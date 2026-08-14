import { useState } from 'react'
import './App.css'
import { ArchiveDetail } from './components/ArchiveDetail'
import { ConfirmCard } from './components/ConfirmCard'
import { DevEvalPage } from './components/DevEvalPage'
import { HomeScreen } from './components/HomeScreen'
import { LoadingScreen } from './components/LoadingScreen'
import { MilestoneCard } from './components/MilestoneCard'
import { ResultArchiveCard } from './components/ResultArchiveCard'
import { ReviewTimeline } from './components/ReviewTimeline'
import { TarotResult } from './components/TarotResult'
import { TextInputScreen } from './components/TextInputScreen'
import { VariableCard } from './components/VariableCard'
import { generateArchiveResult, generateMoreVariables, generateTarotResult, generateVariableCard, parseEvent } from './engine/pipeline'
import { completeSession, createSession, getLatestIncompleteSession, getSession, getSessions, saveReality, updateSession } from './storage/sessionStorage'

function MainApp() {
  const [phase, setPhase] = useState('home')
  const [sessionId, setSessionId] = useState(null)
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)
  const [parseResult, setParseResult] = useState(null)
  const [currentVarIndex, setCurrentVarIndex] = useState(0)
  const [currentCard, setCurrentCard] = useState(null)
  const [choices, setChoices] = useState([])
  const [tarotResult, setTarotResult] = useState(null)
  const [archiveResult, setArchiveResult] = useState(null)
  const [revealedCards, setRevealedCards] = useState(0)
  const [customInput, setCustomInput] = useState('')
  const [extraConcern, setExtraConcern] = useState('')
  const [latestIncompleteSession, setLatestIncompleteSession] = useState(() => getLatestIncompleteSession())
  const [sessions, setSessions] = useState(() => getSessions())
  const [selectedArchiveId, setSelectedArchiveId] = useState(null)

  function refreshStoredSessions() {
    setLatestIncompleteSession(getLatestIncompleteSession())
    setSessions(getSessions())
  }

  async function runWithLoading(action) {
    setLoading(true)
    try {
      await action()
    } catch (error) {
      alert('API调用失败: ' + error.message)
    }
    setLoading(false)
  }

  function setPhaseAndSave(nextPhase, nextSessionId = sessionId) {
    setPhase(nextPhase)
    updateSession(nextSessionId, { phase: nextPhase })
    refreshStoredSessions()
  }

  function startNewSession() {
    setSessionId(null)
    setInputText('')
    setParseResult(null)
    setCurrentVarIndex(0)
    setCurrentCard(null)
    setChoices([])
    setTarotResult(null)
    setArchiveResult(null)
    setRevealedCards(0)
    setCustomInput('')
    setExtraConcern('')
    setPhase('input')
  }

  function reviseInput() {
    setSessionId(null)
    setParseResult(null)
    setCurrentVarIndex(0)
    setCurrentCard(null)
    setChoices([])
    setTarotResult(null)
    setArchiveResult(null)
    setRevealedCards(0)
    setCustomInput('')
    setExtraConcern('')
    setPhase('input')
  }

  async function restoreSession(session) {
    setSessionId(session.id)
    setInputText(session.inputText || '')
    setParseResult(session.parseResult || null)
    setCurrentVarIndex(session.currentVarIndex || 0)
    setCurrentCard(session.currentCard || null)
    setChoices(session.choices || [])
    setTarotResult(session.tarotResult || null)
    setArchiveResult(session.archiveResult || null)
    setRevealedCards(session.revealedCards || 0)
    setCustomInput('')
    setExtraConcern('')

    if (session.phase === 'card' && session.parseResult && !session.currentCard) {
      await runWithLoading(async () => {
        await showCard(session.currentVarIndex || 0, session.parseResult, session.choices || [], session.id)
      })
      return
    }

    setPhase(session.phase || 'input')
  }

  async function handleSubmit() {
    if (!inputText.trim()) return

    await runWithLoading(async () => {
      const result = await parseEvent(inputText)

      setParseResult(result)
      setPhase('confirm')
    })
  }

  async function showCard(index, nextParseResult = parseResult, nextChoices = choices, nextSessionId = sessionId) {
    const variable = nextParseResult.variables[index]
    const card = await generateVariableCard(variable, nextChoices)

    setCurrentCard(card)
    setCurrentVarIndex(index)
    setPhase('card')
    updateSession(nextSessionId, {
      phase: 'card',
      parseResult: nextParseResult,
      currentVarIndex: index,
      currentCard: card,
      choices: nextChoices,
    })
    refreshStoredSessions()
  }

  async function handleConfirm() {
    await runWithLoading(async () => {
      const nextSession = sessionId || createSession(inputText)
      const nextSessionId = nextSession.id || sessionId

      setSessionId(nextSessionId)
      updateSession(nextSessionId, {
        phase: 'confirm',
        inputText,
        parseResult,
        currentVarIndex: 0,
        currentCard: null,
        choices: [],
        tarotResult: null,
        archiveResult: null,
        revealedCards: 0,
      })
      await showCard(0, parseResult, [], nextSessionId)
    })
  }

  async function handleChoice(direction) {
    const variable = parseResult.variables[currentVarIndex]
    const choiceText = direction === 'custom'
      ? `补充: ${customInput}`
      : direction === 'left' ? currentCard.left_text : currentCard.right_text
    const nextChoices = [...choices, { variable: variable.content, choice: choiceText }]
    const nextIndex = currentVarIndex + 1

    setChoices(nextChoices)
    setCustomInput('')
    updateSession(sessionId, {
      choices: nextChoices,
      currentVarIndex,
      currentCard,
    })

    if (nextIndex >= parseResult.variables.length || (nextIndex > 0 && nextIndex % 5 === 0)) {
      setPhaseAndSave('milestone')
      return
    }

    await runWithLoading(async () => {
      await showCard(nextIndex, parseResult, nextChoices)
    })
  }

  async function handleEnd() {
    await runWithLoading(async () => {
      const result = await generateTarotResult(parseResult, choices)
      const nextArchiveResult = await generateArchiveResult(parseResult, choices)

      setTarotResult(result)
      setArchiveResult(nextArchiveResult)
      setPhase('archiveResult')
      completeSession(sessionId, result, nextArchiveResult)
      refreshStoredSessions()
    })
  }

  async function handleContinue() {
    await runWithLoading(async () => {
      const moreVars = await generateMoreVariables(inputText, parseResult, choices, extraConcern)

      if (!moreVars.variables) return

      const newVars = moreVars.variables.map((variable, index) => ({
        ...variable,
        id: parseResult.variables.length + index + 1,
      }))
      const nextParseResult = {
        ...parseResult,
        variables: [...parseResult.variables, ...newVars],
      }

      setParseResult(nextParseResult)
      setExtraConcern('')
      updateSession(sessionId, { parseResult: nextParseResult })
      await showCard(currentVarIndex + 1, nextParseResult)
    })
  }

  function handleReveal(nextRevealedCards) {
    setRevealedCards(nextRevealedCards)
    updateSession(sessionId, { revealedCards: nextRevealedCards })
  }

  function handleViewTarot() {
    setPhase('result')
    updateSession(sessionId, { phase: 'result' })
    refreshStoredSessions()
  }

  function handleReturnHome() {
    setSessionId(null)
    setInputText('')
    setParseResult(null)
    setCurrentVarIndex(0)
    setCurrentCard(null)
    setChoices([])
    setTarotResult(null)
    setArchiveResult(null)
    setRevealedCards(0)
    setCustomInput('')
    setExtraConcern('')
    setPhase('home')
    refreshStoredSessions()
  }

  async function handleContinueFromResult() {
    updateSession(sessionId, {
      status: 'incomplete',
      phase: 'milestone',
      tarotResult,
      archiveResult,
      revealedCards,
    })
    setPhase('milestone')
    refreshStoredSessions()
  }

  function handleExitToHome() {
    updateSession(sessionId, {
      phase,
      inputText,
      parseResult,
      currentVarIndex,
      currentCard,
      choices,
      tarotResult,
      archiveResult,
      revealedCards,
    })
    refreshStoredSessions()
    setPhase('home')
  }

  function openReview() {
    refreshStoredSessions()
    setPhase('review')
  }

  function openArchiveDetail(nextSessionId) {
    setSelectedArchiveId(nextSessionId)
    setPhase('archiveDetail')
  }

  function handleSaveReality(nextSessionId, realityPatch) {
    saveReality(nextSessionId, realityPatch)
    refreshStoredSessions()
  }

  if (loading) return <LoadingScreen />

  if (phase === 'home') {
    return (
      <HomeScreen
        hasIncompleteSession={!!latestIncompleteSession}
        onStart={startNewSession}
        onResume={() => restoreSession(latestIncompleteSession)}
        onReview={openReview}
      />
    )
  }

  if (phase === 'review') {
    return (
      <ReviewTimeline
        sessions={sessions}
        onBack={() => setPhase('home')}
        onOpenSession={openArchiveDetail}
        onResumeSession={restoreSession}
      />
    )
  }

  if (phase === 'archiveDetail') {
    const selectedSession = getSession(selectedArchiveId)

    return selectedSession ? (
      <ArchiveDetail
        session={selectedSession}
        onBack={() => setPhase('review')}
        onSaveReality={handleSaveReality}
      />
    ) : null
  }

  if (phase === 'input') {
    return (
      <TextInputScreen
        inputText={inputText}
        onInputChange={setInputText}
        onSubmit={handleSubmit}
      />
    )
  }

  if (phase === 'confirm' && parseResult) {
    return (
      <ConfirmCard
        summary={parseResult.confirmation_summary}
        onConfirm={handleConfirm}
        onReject={reviseInput}
      />
    )
  }

  if (phase === 'card' && currentCard) {
    return (
      <VariableCard
        card={currentCard}
        currentIndex={currentVarIndex}
        totalCount={parseResult.variables.length}
        customInput={customInput}
        onCustomInputChange={setCustomInput}
        onChoice={handleChoice}
        onExit={handleExitToHome}
      />
    )
  }

  if (phase === 'milestone') {
    return (
      <MilestoneCard
        extraConcern={extraConcern}
        onExtraConcernChange={setExtraConcern}
        onContinue={handleContinue}
        onAddConcern={handleContinue}
        onEnd={handleEnd}
      />
    )
  }

  if (phase === 'archiveResult' && archiveResult) {
    return (
      <ResultArchiveCard
        archiveResult={archiveResult}
        onViewTarot={handleViewTarot}
        onContinue={handleContinueFromResult}
      />
    )
  }

  if (phase === 'result' && tarotResult) {
    return (
      <TarotResult
        result={tarotResult}
        revealedCards={revealedCards}
        onReveal={handleReveal}
        onContinue={handleContinueFromResult}
        onHome={handleReturnHome}
      />
    )
  }

  return null
}

export default function App() {
  const isDevPage = window.location.pathname === '/dev'

  if (isDevPage) return <DevEvalPage />

  return <MainApp />
}
