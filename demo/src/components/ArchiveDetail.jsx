import { useState } from 'react'

const outcomeOptions = ['未发生', '部分发生', '发生了']

export function ArchiveDetail({ session, onBack, onSaveReality }) {
  const [side, setSide] = useState('front')
  const [outcomeText, setOutcomeText] = useState(session.reality?.outcomeText || '')
  const [outcomeVsFear, setOutcomeVsFear] = useState(session.reality?.outcomeVsFear || '未发生')
  const [customReflection, setCustomReflection] = useState(session.reality?.customReflection || '')

  function saveReality() {
    onSaveReality(session.id, {
      outcomeText,
      outcomeVsFear,
      customReflection,
    })
  }

  const cards = session.tarotResult?.cards || []

  return (
    <div className="archive-detail-page">
      <header className="archive-detail-header">
        <button onClick={onBack}>返回复盘</button>
        <div className="detail-switch">
          <button className={side === 'front' ? 'active' : ''} onClick={() => setSide('front')}>推演结果</button>
          <button className={side === 'back' ? 'active' : ''} onClick={() => setSide('back')}>真实结局</button>
        </div>
      </header>

      {side === 'front' ? (
        <main className="archive-detail-card">
          <section className="detail-summary">
            <span>{session.parseResult?.fear_driver || '未标记'}</span>
            <h1>{session.parseResult?.core_fear || session.inputText}</h1>
            <p>{session.inputText}</p>
          </section>

          {session.archiveResult && (
            <section className="detail-archive-result">
              <span>结果档案</span>
              <h2>{session.archiveResult.symbol || '✦'} {session.archiveResult.type_label || '未命名档案'}</h2>
              <p>{session.archiveResult.description}</p>
            </section>
          )}

          <section className="detail-tarot-row">
            {cards.map(card => (
              <article key={`${card.position}-${card.name}`}>
                <span>{card.position}</span>
                <h2>{card.name} · {card.orientation}</h2>
                <p>{card.reading}</p>
              </article>
            ))}
          </section>

          <section className="detail-path">
            <h2>选择路径</h2>
            {session.choices?.length ? session.choices.map((choice, index) => (
              <div key={`${choice.variable}-${index}`}>
                <span>#{index + 1}</span>
                <p>{choice.variable}</p>
                <strong>{choice.choice}</strong>
              </div>
            )) : <p>没有记录选择路径</p>}
          </section>
        </main>
      ) : (
        <main className="archive-detail-card reality-side">
          <section className="detail-summary">
            <span>{session.reality?.filled ? '已回填' : '未回填'}</span>
            <h1>真实结局回填</h1>
            <p>记录后来实际发生的事，用来和当时的恐惧牌做对照。</p>
          </section>

          <label className="reality-field">
            <span>后来实际发生了什么</span>
            <textarea
              value={outcomeText}
              onChange={event => setOutcomeText(event.target.value)}
              rows={6}
              placeholder="写下真实结局..."
            />
          </label>

          <div className="reality-options">
            {outcomeOptions.map(option => (
              <button
                key={option}
                className={outcomeVsFear === option ? 'active' : ''}
                onClick={() => setOutcomeVsFear(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <label className="reality-field">
            <span>你现在怎么看当时最担心的点</span>
            <textarea
              value={customReflection}
              onChange={event => setCustomReflection(event.target.value)}
              rows={4}
              placeholder="可选：写下错判、放大或仍然成立的部分..."
            />
          </label>

          <button className="reality-save" onClick={saveReality} disabled={!outcomeText.trim()}>
            保存真实结局
          </button>
        </main>
      )}
    </div>
  )
}
