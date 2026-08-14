export function TarotResult({ result, revealedCards, onReveal, onContinue, onHome }) {
  return (
    <div className="container result-screen">
      <div className="tarot-spread">
        {result.cards.map((card, index) => (
          <div
            key={`${card.position}-${card.name}`}
            className={`tarot-card ${index < revealedCards ? 'revealed' : ''}`}
            onClick={() => {
              if (revealedCards <= index) onReveal(index + 1)
            }}
          >
            {index < revealedCards ? (
              <>
                <div className="position-label">{card.position}</div>
                <div className="card-name">{card.name} · {card.orientation}</div>
                <div className="reading">{card.reading}</div>
              </>
            ) : (
              <div className="card-back">✦</div>
            )}
          </div>
        ))}
      </div>
      {revealedCards >= result.cards.length && (
        <div className="result-actions">
          <button onClick={onContinue}>继续补卡</button>
          <button onClick={onHome}>回首页</button>
        </div>
      )}
    </div>
  )
}
