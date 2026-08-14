import { useState } from 'react'
import { testScenarios } from '../data/testScenarios'
import { generateMoreVariables, generateTarotResult, generateVariableCard, parseEvent } from '../engine/pipeline'

const parseTags = ['事实不准', '猜内心', '太泛', '恐惧抓准', '变量清楚', 'OK']
const variableTags = ['title太长', '像建议', '左右不对称', '不是未知量', '文案有力', 'OK']
const tarotTags = ['太泛', '太安慰', '像建议', '能落回事件', '读牌有画面', 'OK']

function JsonBlock({ data }) {
  return <pre className="dev-json">{JSON.stringify(data, null, 2)}</pre>
}

function Section({ title, eyebrow, actions, children }) {
  return (
    <section className="dev-section">
      <div className="dev-section-head">
        <div>
          {eyebrow && <div className="dev-eyebrow">{eyebrow}</div>}
          <h2>{title}</h2>
        </div>
        {actions && <div className="dev-section-actions">{actions}</div>}
      </div>
      {children}
    </section>
  )
}

function FeedbackTags({ feedbackKey, options, selectedTags, customValue, onToggle, onCustomChange, onCustomAdd }) {
  return (
    <div className="dev-feedback">
      <div className="dev-feedback-label">反馈 tag</div>
      <div className="dev-tags">
        {options.map(tag => {
          const active = selectedTags.includes(tag)

          return (
            <button
              key={tag}
              type="button"
              className={active ? 'active' : ''}
              onClick={() => onToggle(feedbackKey, tag)}
            >
              {tag}
            </button>
          )
        })}
      </div>
      <form className="dev-custom-tag" onSubmit={event => onCustomAdd(event, feedbackKey)}>
        <input
          value={customValue}
          onChange={event => onCustomChange(feedbackKey, event.target.value)}
          placeholder="输入自定义 tag"
        />
        <button type="submit">添加</button>
      </form>
    </div>
  )
}

function buildFeedbackExport(state) {
  return {
    exported_at: new Date().toISOString(),
    scenario: state.scenario,
    input: state.input,
    feedback: state.feedback,
    output: {
      parse_result: state.parseResult,
      generated_cards: state.generatedCards,
      choices: state.choices,
      tarot_result: state.tarotResult,
    },
  }
}

export function DevEvalPage() {
  const [inputText, setInputText] = useState(testScenarios[0].text)
  const [selectedId, setSelectedId] = useState(testScenarios[0].id)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [parseResult, setParseResult] = useState(null)
  const [currentVarIndex, setCurrentVarIndex] = useState(0)
  const [currentCard, setCurrentCard] = useState(null)
  const [generatedCards, setGeneratedCards] = useState([])
  const [choices, setChoices] = useState([])
  const [customChoice, setCustomChoice] = useState('')
  const [tarotResult, setTarotResult] = useState(null)
  const [phase, setPhase] = useState('input')
  const [feedback, setFeedback] = useState({})
  const [customTags, setCustomTags] = useState({})
  const [copyStatus, setCopyStatus] = useState('')

  function getScenario() {
    const scenario = testScenarios.find(item => item.id === selectedId)
    return scenario ? { id: scenario.id, title: scenario.title } : { id: 'custom', title: '手动输入' }
  }

  function resetReviewState() {
    setError('')
    setParseResult(null)
    setCurrentVarIndex(0)
    setCurrentCard(null)
    setGeneratedCards([])
    setChoices([])
    setCustomChoice('')
    setTarotResult(null)
    setPhase('input')
    setFeedback({})
    setCustomTags({})
    setCopyStatus('')
  }

  function selectScenario(scenario) {
    setSelectedId(scenario.id)
    setInputText(scenario.text)
    resetReviewState()
  }

  function updateInputText(value) {
    setInputText(value)
    if (selectedId !== 'custom') {
      setSelectedId('custom')
    }
  }

  async function runWithLoading(task) {
    setLoading(true)
    setError('')

    try {
      await task()
    } catch (runError) {
      setError(runError.message)
    }

    setLoading(false)
  }

  async function showCard(index, nextParseResult = parseResult, nextChoices = choices) {
    const variable = nextParseResult.variables[index]
    if (!variable) return

    const card = await generateVariableCard(variable, nextChoices)
    const generatedCard = { index, variable, card }

    setCurrentVarIndex(index)
    setCurrentCard(card)
    setGeneratedCards(previous => {
      const nextCards = previous.filter(item => item.index !== index)
      return [...nextCards, generatedCard].sort((a, b) => a.index - b.index)
    })
    setPhase('card')
  }

  async function runParse() {
    if (!inputText.trim()) return

    setFeedback({})
    setCustomTags({})
    setCopyStatus('')
    setGeneratedCards([])
    setChoices([])
    setTarotResult(null)
    setCustomChoice('')

    await runWithLoading(async () => {
      const result = await parseEvent(inputText)
      setParseResult(result)
      await showCard(0, result, [])
    })
  }

  async function chooseCard(choiceType) {
    if (!parseResult || !currentCard) return

    const variable = parseResult.variables[currentVarIndex]
    const choiceText = choiceType === 'custom'
      ? `补充: ${customChoice}`
      : choiceType === 'left' ? currentCard.left_text : currentCard.right_text
    const nextChoices = [...choices, { variable: variable.content, choice: choiceText }]
    const nextIndex = currentVarIndex + 1

    setChoices(nextChoices)
    setCustomChoice('')

    if (nextIndex >= parseResult.variables.length) {
      setPhase('milestone')
      return
    }

    await runWithLoading(async () => {
      await showCard(nextIndex, parseResult, nextChoices)
    })
  }

  async function continueWithMoreVariables() {
    if (!parseResult) return

    await runWithLoading(async () => {
      const moreVars = await generateMoreVariables(inputText, parseResult, choices)
      const incomingVars = moreVars.variables || []
      if (!incomingVars.length) return

      const newVars = incomingVars.map((variable, index) => ({
        ...variable,
        id: parseResult.variables.length + index + 1,
      }))
      const nextParseResult = {
        ...parseResult,
        variables: [...parseResult.variables, ...newVars],
      }

      setParseResult(nextParseResult)
      await showCard(currentVarIndex + 1, nextParseResult, choices)
    })
  }

  async function finishEval() {
    if (!parseResult) return

    await runWithLoading(async () => {
      const result = await generateTarotResult(parseResult, choices)
      setTarotResult(result)
      setPhase('result')
    })
  }

  function toggleFeedbackTag(feedbackKey, tag) {
    setFeedback(previous => {
      const currentTags = previous[feedbackKey] || []
      const nextTags = currentTags.includes(tag)
        ? currentTags.filter(item => item !== tag)
        : [...currentTags, tag]

      return {
        ...previous,
        [feedbackKey]: nextTags,
      }
    })
  }

  function changeCustomTag(feedbackKey, value) {
    setCustomTags(previous => ({
      ...previous,
      [feedbackKey]: value,
    }))
  }

  function addCustomTag(event, feedbackKey) {
    event.preventDefault()

    const value = (customTags[feedbackKey] || '').trim()
    if (!value) return

    setFeedback(previous => {
      const currentTags = previous[feedbackKey] || []
      if (currentTags.includes(value)) return previous

      return {
        ...previous,
        [feedbackKey]: [...currentTags, value],
      }
    })
    setCustomTags(previous => ({
      ...previous,
      [feedbackKey]: '',
    }))
  }

  function getFeedbackExport() {
    if (!parseResult) return ''

    return JSON.stringify(buildFeedbackExport({
      scenario: getScenario(),
      input: inputText,
      feedback,
      parseResult,
      generatedCards,
      choices,
      tarotResult,
    }), null, 2)
  }

  async function copyFeedback() {
    const exportText = getFeedbackExport()
    if (!exportText) return

    await navigator.clipboard.writeText(exportText)
    setCopyStatus('已复制反馈 JSON')
  }

  function downloadFeedback() {
    const exportText = getFeedbackExport()
    if (!exportText) return

    const blob = new Blob([exportText], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
    link.href = url
    link.download = `unfold-eval-feedback-${timestamp}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const selectedFeedbackCount = Object.values(feedback).reduce((count, tags) => count + tags.length, 0)
  const totalVariables = parseResult?.variables.length || 0
  const currentVariable = parseResult?.variables[currentVarIndex]

  return (
    <main className="dev-page">
      <aside className="dev-sidebar">
        <div className="dev-sidebar-intro">
          <h1>Unfold Prompt Eval</h1>
          <p>选择场景或手动输入，逐张选择变量卡，继续时按选择补变量，结束后生成结果牌阵。</p>
        </div>
        <div className="dev-scenario-list">
          {testScenarios.map(scenario => (
            <button
              key={scenario.id}
              className={scenario.id === selectedId ? 'active' : ''}
              onClick={() => selectScenario(scenario)}
            >
              <span>{String(scenario.id).padStart(2, '0')}</span>
              {scenario.title}
            </button>
          ))}
        </div>
      </aside>

      <div className="dev-content">
        <Section title="测试输入" eyebrow="Input">
          <textarea
            value={inputText}
            onChange={event => updateInputText(event.target.value)}
            rows={7}
          />
          <div className="dev-actions">
            <button onClick={runParse} disabled={loading || !inputText.trim()}>
              {loading ? '运行中...' : '解析并开始互动'}
            </button>
            {parseResult && <button onClick={resetReviewState}>重置评测</button>}
          </div>
          {error && <div className="dev-error">{error}</div>}
        </Section>

        {parseResult && (
          <>
            <Section
              title="反馈导出"
              eyebrow="Review"
              actions={
                <>
                  <button type="button" onClick={copyFeedback}>复制反馈</button>
                  <button type="button" onClick={downloadFeedback}>下载 JSON</button>
                </>
              }
            >
              <div className="dev-export-summary">
                <div>
                  <strong>{selectedFeedbackCount}</strong>
                  <span>已选反馈 tag</span>
                </div>
                <p>{copyStatus || '互动选择、补变量、结果牌阵和反馈 tag 都会进入导出 JSON。'}</p>
              </div>
            </Section>

            <Section title="互动进度" eyebrow="Flow">
              <div className="dev-progress-grid">
                <article>
                  <strong>{choices.length}</strong>
                  <span>已选择</span>
                </article>
                <article>
                  <strong>{totalVariables}</strong>
                  <span>当前变量池</span>
                </article>
                <article>
                  <strong>{phase === 'result' ? '已生成' : '未生成'}</strong>
                  <span>结果牌阵</span>
                </article>
              </div>
              {!!choices.length && (
                <div className="dev-choice-history">
                  {choices.map((choice, index) => (
                    <div key={`${choice.variable}-${index}`}>
                      <span>#{index + 1}</span>
                      <p>{choice.variable}</p>
                      <strong>{choice.choice}</strong>
                    </div>
                  ))}
                </div>
              )}
            </Section>

            <Section title="事件解析" eyebrow="Parse">
              <div className="dev-insight-grid">
                <article>
                  <span>core_fear</span>
                  <p>{parseResult.core_fear}</p>
                </article>
                <article>
                  <span>fear_driver</span>
                  <p>{parseResult.fear_driver}</p>
                </article>
              </div>
              <div className="dev-full-note">
                <span>confirmation_summary</span>
                <p>{parseResult.confirmation_summary}</p>
              </div>
              <FeedbackTags
                feedbackKey="parse"
                options={parseTags}
                selectedTags={feedback.parse || []}
                customValue={customTags.parse || ''}
                onToggle={toggleFeedbackTag}
                onCustomChange={changeCustomTag}
                onCustomAdd={addCustomTag}
              />
            </Section>

            {phase === 'card' && currentCard && currentVariable && (
              <Section title="当前变量卡" eyebrow={`Card ${currentVarIndex + 1} / ${totalVariables}`}>
                <article className="dev-current-card">
                  <div className="dev-meta">#{currentVariable.id} · {currentVariable.category}</div>
                  <h3>{currentCard.title}</h3>
                  <p>{currentVariable.content}</p>
                  <div className="dev-choice-row interactive">
                    <button type="button" onClick={() => chooseCard('left')} disabled={loading}>
                      {currentCard.left_text}
                    </button>
                    <button type="button" onClick={() => chooseCard('right')} disabled={loading}>
                      {currentCard.right_text}
                    </button>
                  </div>
                  <div className="dev-custom-choice">
                    <input
                      value={customChoice}
                      onChange={event => setCustomChoice(event.target.value)}
                      placeholder="都不对？写下新的事实或不确定点"
                    />
                    <button type="button" onClick={() => chooseCard('custom')} disabled={loading || !customChoice.trim()}>
                      使用补充
                    </button>
                  </div>
                  <FeedbackTags
                    feedbackKey={`card:${currentVariable.id}`}
                    options={variableTags}
                    selectedTags={feedback[`card:${currentVariable.id}`] || []}
                    customValue={customTags[`card:${currentVariable.id}`] || ''}
                    onToggle={toggleFeedbackTag}
                    onCustomChange={changeCustomTag}
                    onCustomAdd={addCustomTag}
                  />
                </article>
              </Section>
            )}

            {phase === 'milestone' && (
              <Section title="里程碑" eyebrow="Continue or Finish">
                <div className="dev-milestone-panel">
                  <p>当前变量池已经走完。可以结束生成结果，也可以基于刚才的选择追加 3-5 张新变量卡。</p>
                  <div className="dev-actions">
                    <button type="button" onClick={finishEval} disabled={loading || !choices.length}>结束并生成牌阵</button>
                    <button type="button" onClick={continueWithMoreVariables} disabled={loading}>继续补变量</button>
                  </div>
                </div>
              </Section>
            )}

            {!!generatedCards.length && (
              <Section title="已生成变量卡" eyebrow="Generated Cards">
                <div className="dev-card-list">
                  {generatedCards.map(({ variable, card, index }) => (
                    <article className="dev-mini-card" key={`${variable.id}-${card.title}`}>
                      <div className="dev-meta">#{index + 1} · {variable.category}</div>
                      <h3>{card.title}</h3>
                      <p>{variable.content}</p>
                      <div className="dev-choice-row">
                        <span>{card.left_text}</span>
                        <span>{card.right_text}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </Section>
            )}

            {tarotResult && (
              <Section title="结果牌阵" eyebrow="Tarot">
                <div className="dev-card-list tarot-eval">
                  {tarotResult.cards.map(card => {
                    const feedbackKey = `tarot:${card.position}`

                    return (
                      <article className="dev-mini-card" key={`${card.position}-${card.name}`}>
                        <div className="dev-meta">{card.position}</div>
                        <h3>{card.name} · {card.orientation}</h3>
                        <p>{card.reading}</p>
                        <FeedbackTags
                          feedbackKey={feedbackKey}
                          options={tarotTags}
                          selectedTags={feedback[feedbackKey] || []}
                          customValue={customTags[feedbackKey] || ''}
                          onToggle={toggleFeedbackTag}
                          onCustomChange={changeCustomTag}
                          onCustomAdd={addCustomTag}
                        />
                      </article>
                    )
                  })}
                </div>
                <div className="dev-full-note result-summary">
                  <span>final_summary</span>
                  <p>{tarotResult.final_summary}</p>
                </div>
              </Section>
            )}

            <Section title="原始 JSON" eyebrow="Debug">
              <details className="dev-details">
                <summary>展开当前 eval 状态</summary>
                <JsonBlock data={{ parseResult, generatedCards, choices, tarotResult }} />
              </details>
            </Section>
          </>
        )}
      </div>
    </main>
  )
}
