const STORAGE_KEY = 'unfold.sessions.v1'

function readSessions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function writeSessions(sessions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
}

function createId() {
  if (crypto.randomUUID) return crypto.randomUUID()
  return `session-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function createSession(inputText) {
  const now = new Date().toISOString()
  const session = {
    id: createId(),
    createdAt: now,
    updatedAt: now,
    status: 'incomplete',
    phase: 'confirm',
    inputText,
    parseResult: null,
    currentVarIndex: 0,
    currentCard: null,
    choices: [],
    tarotResult: null,
    archiveResult: null,
    revealedCards: 0,
    reality: {
      filled: false,
      outcomeText: '',
      filledAt: null,
    },
  }

  writeSessions([session, ...readSessions()])
  return session
}

export function updateSession(sessionId, patch) {
  if (!sessionId) return null

  const now = new Date().toISOString()
  const sessions = readSessions()
  const nextSessions = sessions.map(session => {
    if (session.id !== sessionId) return session

    return {
      ...session,
      ...patch,
      updatedAt: now,
    }
  })

  writeSessions(nextSessions)
  return nextSessions.find(session => session.id === sessionId) || null
}

export function completeSession(sessionId, tarotResult, archiveResult) {
  return updateSession(sessionId, {
    status: 'completed',
    phase: 'archiveResult',
    tarotResult,
    archiveResult,
  })
}

export function getSessions() {
  return readSessions().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
}

export function getLatestIncompleteSession() {
  return getSessions().find(session => session.status === 'incomplete') || null
}

export function getSession(sessionId) {
  return getSessions().find(session => session.id === sessionId) || null
}

export function saveReality(sessionId, realityPatch) {
  const existingSession = getSession(sessionId)
  const existingReality = existingSession?.reality || {}

  return updateSession(sessionId, {
    reality: {
      ...existingReality,
      ...realityPatch,
      filled: true,
      filledAt: new Date().toISOString(),
    },
  })
}
