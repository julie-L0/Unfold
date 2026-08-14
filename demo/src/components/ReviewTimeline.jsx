import { useState } from 'react'

function formatDate(value) {
  return new Intl.DateTimeFormat('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value))
}

function ArchiveThumb({ session, onOpen, onResume }) {
  const completed = session.status === 'completed'
  const realityFilled = !!session.reality?.filled
  const cards = session.tarotResult?.cards || []
  const archiveType = session.archiveResult?.type_label || '未命名档案'
  const archiveTitle = session.archiveResult
    ? `${session.archiveResult.symbol || '✦'} · ${archiveType}`
    : session.parseResult?.core_fear || session.inputText || '未完成推演'

  return (
    <button
      className={`review-archive ${completed ? 'completed' : 'incomplete'}`}
      onClick={() => completed ? onOpen(session.id) : onResume(session)}
    >
      <div className="archive-stack">
        {[0, 1, 2].map(index => (
          <span key={index}>{cards[index]?.name?.slice(0, 2) || '✦'}</span>
        ))}
      </div>
      <div className="archive-meta">
        <strong>{archiveTitle}</strong>
        <p>{formatDate(session.updatedAt || session.createdAt)}</p>
      </div>
      <div className="archive-badges">
        <span>{completed ? '已完成' : '未完成'}</span>
        {realityFilled && <span className="verified">已回填</span>}
      </div>
    </button>
  )
}

export function ReviewTimeline({ sessions, onBack, onOpenSession, onResumeSession }) {
  const [activeTab, setActiveTab] = useState('timeline')

  return (
    <div className="review-page">
      <header className="review-header">
        <div className="review-tabs">
          <button className={activeTab === 'timeline' ? 'active' : ''} onClick={() => setActiveTab('timeline')}>时间线</button>
          <button className={activeTab === 'patterns' ? 'active' : ''} onClick={() => setActiveTab('patterns')}>模式分析</button>
        </div>
        <button className="review-back" onClick={onBack}>返回</button>
      </header>

      {activeTab === 'timeline' ? (
        <main className="review-grid">
          {sessions.length ? sessions.map(session => (
            <ArchiveThumb
              key={session.id}
              session={session}
              onOpen={onOpenSession}
              onResume={onResumeSession}
            />
          )) : (
            <div className="review-empty">还没有推演档案</div>
          )}
        </main>
      ) : (
        <main className="review-patterns">
          <div className="pattern-symbol">✦</div>
          <p>数据积累中，即将开放</p>
        </main>
      )}
    </div>
  )
}
