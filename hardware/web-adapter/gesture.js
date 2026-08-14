export const CHOICE_DIRECTIONS = new Set(['left', 'right', 'up'])
export const SUPPLEMENTAL_DIRECTIONS = new Set(['up', 'down'])

export const DEFAULT_GESTURE_CONFIG = {
  maxSpeed: 900,
  previewThreshold: 0.35,
  confirmThreshold: 0.75,
  curve: 0.85,
}

export function clamp01(value) {
  if (!Number.isFinite(value)) return 0
  return Math.min(1, Math.max(0, value))
}

export function speedToStrength(speed, config = {}) {
  const merged = { ...DEFAULT_GESTURE_CONFIG, ...config }
  const raw = clamp01(Number(speed) / merged.maxSpeed)
  return clamp01(Math.pow(raw, merged.curve))
}

export function createChoiceGesture({ direction, speed, config } = {}) {
  if (!CHOICE_DIRECTIONS.has(direction)) {
    return {
      type: 'gesture',
      mode: 'choice',
      direction,
      strength: 0,
      phase: 'ignored',
      confirmed: false,
      reason: 'unsupported_choice_direction',
    }
  }

  const merged = { ...DEFAULT_GESTURE_CONFIG, ...config }
  const strength = speedToStrength(speed, merged)
  const confirmed = strength >= merged.confirmThreshold
  const phase = confirmed
    ? 'confirm'
    : strength >= merged.previewThreshold
      ? 'preview'
      : 'idle'

  return {
    type: 'gesture',
    mode: 'choice',
    direction,
    strength,
    phase,
    confirmed,
  }
}

export function createSupplementalGesture({ direction } = {}) {
  if (!SUPPLEMENTAL_DIRECTIONS.has(direction)) {
    return {
      type: 'gesture',
      mode: 'supplemental_input',
      direction,
      action: 'ignored',
      reason: 'unsupported_supplemental_direction',
    }
  }

  return {
    type: 'gesture',
    mode: 'supplemental_input',
    direction,
    action: direction === 'up' ? 'enter_input' : 'submit_text',
  }
}

export function mapChoiceGestureToCardStyle(event) {
  const strength = clamp01(event?.strength ?? 0)
  const distance = Math.round(strength * 130)
  const rotate = Math.round(strength * 11)

  if (event?.direction === 'left') {
    return {
      transform: `translate(${-distance}px, 0) rotate(${-rotate}deg)`,
      selectedDirection: 'left',
    }
  }

  if (event?.direction === 'right') {
    return {
      transform: `translate(${distance}px, 0) rotate(${rotate}deg)`,
      selectedDirection: 'right',
    }
  }

  if (event?.direction === 'up') {
    return {
      transform: `translate(0, ${-distance}px) rotate(0deg)`,
      selectedDirection: 'up',
    }
  }

  return {
    transform: 'translate(0, 0) rotate(0deg)',
    selectedDirection: null,
  }
}

export function canSubmitSupplementalText({ isInputMode, text } = {}) {
  return Boolean(isInputMode && typeof text === 'string' && text.trim().length > 0)
}

export function mapSupplementalGestureToIntent(event, state = {}) {
  if (event?.mode !== 'supplemental_input') {
    return { intent: 'none' }
  }

  if (event.action === 'enter_input') {
    return { intent: 'enter_input' }
  }

  if (event.action === 'submit_text') {
    return canSubmitSupplementalText(state)
      ? { intent: 'submit_text' }
      : { intent: 'blocked', reason: 'no_text_to_submit' }
  }

  return { intent: 'none' }
}
