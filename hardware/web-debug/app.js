import {
  createChoiceGesture,
  createSupplementalGesture,
  guidanceToRingStyle,
  mapChoiceGestureToCardStyle,
  mapHeartRateToGuidance,
  mapSupplementalGestureToIntent,
} from '../web-adapter/index.js'

const state = {
  mode: 'choice',
  isInputMode: false,
  lastHeartIntensity: 0.35,
  lastEvent: {},
}

const elements = {
  stage: document.querySelector('.stage'),
  breathingField: document.querySelector('#breathingField'),
  card: document.querySelector('#ritualCard'),
  cardTitle: document.querySelector('#cardTitle'),
  cardSubtitle: document.querySelector('#cardSubtitle'),
  eventLog: document.querySelector('#eventLog'),
  speedInput: document.querySelector('#speedInput'),
  speedOutput: document.querySelector('#speedOutput'),
  supplementText: document.querySelector('#supplementText'),
  inputModeStatus: document.querySelector('#inputModeStatus'),
  bpmInput: document.querySelector('#bpmInput'),
  bpmOutput: document.querySelector('#bpmOutput'),
  baselineInput: document.querySelector('#baselineInput'),
  baselineOutput: document.querySelector('#baselineOutput'),
  variabilityInput: document.querySelector('#variabilityInput'),
  variabilityOutput: document.querySelector('#variabilityOutput'),
  signalQualityInput: document.querySelector('#signalQualityInput'),
  modeButtons: [...document.querySelectorAll('[data-mode]')],
  gestureButtons: [...document.querySelectorAll('[data-gesture]')],
}

function numberFromInput(input) {
  return Number(input.value)
}

function writeEvent(event) {
  state.lastEvent = event
  elements.eventLog.textContent = JSON.stringify(event, null, 2)
}

function resetCardAfterDelay() {
  window.setTimeout(() => {
    elements.card.style.transform = 'translate(0, 0) rotate(0deg)'
    elements.stage.dataset.direction = ''
  }, 520)
}

function renderSupplementalStatus() {
  elements.inputModeStatus.textContent = state.isInputMode
    ? '已进入补充输入态。下滑会提交已写内容。'
    : '当前未进入补充输入态。'
}

function renderChoiceGesture(direction) {
  const event = createChoiceGesture({
    direction,
    speed: numberFromInput(elements.speedInput),
  })
  const cardStyle = mapChoiceGestureToCardStyle(event)

  elements.card.style.transform = cardStyle.transform
  elements.stage.dataset.direction = cardStyle.selectedDirection ?? ''

  if (event.phase === 'confirm') {
    elements.cardTitle.textContent = `确认：${direction}`
    elements.cardSubtitle.textContent = '速度超过阈值，当前方向会提交为本轮选择。'
    resetCardAfterDelay()
  } else if (event.phase === 'preview') {
    elements.cardTitle.textContent = `预览：${direction}`
    elements.cardSubtitle.textContent = '速度未过确认阈值，只移动卡片并显示方向文案。'
  } else {
    elements.cardTitle.textContent = '轻微动作'
    elements.cardSubtitle.textContent = '动作太轻，只保留很小的视觉反馈。'
  }

  writeEvent(event)
}

function renderSupplementalGesture(direction) {
  const event = createSupplementalGesture({ direction })
  const intent = mapSupplementalGestureToIntent(event, {
    isInputMode: state.isInputMode,
    text: elements.supplementText.value,
  })

  if (intent.intent === 'enter_input') {
    state.isInputMode = true
    elements.cardTitle.textContent = '进入补充输入'
    elements.cardSubtitle.textContent = '现在可以写入补充内容，下滑等价于点击勾提交。'
  } else if (intent.intent === 'submit_text') {
    state.isInputMode = false
    elements.cardTitle.textContent = '补充已提交'
    elements.cardSubtitle.textContent = elements.supplementText.value.trim()
    elements.supplementText.value = ''
  } else if (intent.intent === 'blocked') {
    elements.cardTitle.textContent = '不能提交'
    elements.cardSubtitle.textContent = '下滑只在进入补充输入态并写入内容后有效。'
  } else {
    elements.cardTitle.textContent = '未使用的手势'
    elements.cardSubtitle.textContent = '补充输入模式只使用上滑进入、下滑提交。'
  }

  renderSupplementalStatus()
  writeEvent({ ...event, resolvedIntent: intent })
}

function handleGesture(direction) {
  if (state.mode === 'choice') {
    renderChoiceGesture(direction)
    return
  }

  renderSupplementalGesture(direction)
}

function updateHeartGuidance() {
  const event = mapHeartRateToGuidance({
    bpm: numberFromInput(elements.bpmInput),
    baselineBpm: numberFromInput(elements.baselineInput),
    variability: numberFromInput(elements.variabilityInput),
    previousIntensity: state.lastHeartIntensity,
    signalQuality: elements.signalQualityInput.value,
  })

  state.lastHeartIntensity = event.guidanceIntensity
  Object.entries(guidanceToRingStyle(event.guidanceIntensity)).forEach(([key, value]) => {
    elements.breathingField.style.setProperty(key, value)
  })

  writeEvent({
    ...state.lastEvent,
    heartGuidance: event,
  })
}

function updateRangeOutputs() {
  elements.speedOutput.value = elements.speedInput.value
  elements.bpmOutput.value = elements.bpmInput.value
  elements.baselineOutput.value = elements.baselineInput.value
  elements.variabilityOutput.value = elements.variabilityInput.value
}

function setMode(mode) {
  state.mode = mode
  elements.modeButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.mode === mode)
  })

  elements.cardTitle.textContent = mode === 'choice' ? '推演选择模式' : '补充输入模式'
  elements.cardSubtitle.textContent = mode === 'choice'
    ? '左 / 右 / 上根据速度预览或确认三种选择。'
    : '上滑进入输入态，下滑提交已写内容。'

  writeEvent({ type: 'mode_change', mode })
}

function bindEvents() {
  elements.modeButtons.forEach((button) => {
    button.addEventListener('click', () => setMode(button.dataset.mode))
  })

  elements.gestureButtons.forEach((button) => {
    button.addEventListener('click', () => handleGesture(button.dataset.gesture))
  })

  ;[
    elements.speedInput,
    elements.bpmInput,
    elements.baselineInput,
    elements.variabilityInput,
  ].forEach((input) => {
    input.addEventListener('input', () => {
      updateRangeOutputs()
      updateHeartGuidance()
    })
  })

  elements.signalQualityInput.addEventListener('change', updateHeartGuidance)

  window.addEventListener('keydown', (event) => {
    const keyMap = {
      ArrowLeft: 'left',
      ArrowRight: 'right',
      ArrowUp: 'up',
      ArrowDown: 'down',
    }

    const direction = keyMap[event.key]
    if (!direction) return
    event.preventDefault()
    handleGesture(direction)
  })
}

updateRangeOutputs()
renderSupplementalStatus()
bindEvents()
updateHeartGuidance()
writeEvent({ type: 'ready', mode: state.mode })
