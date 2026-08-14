import { useDirectionalSwipe } from '../input/useDirectionalSwipe'

const swipeThreshold = 88
const maxDrag = 148

export function ResultArchiveCard({ archiveResult, onViewTarot, onContinue }) {
  const { dragX, styleVars, handlePointerDown, handlePointerMove, handlePointerUp, handlePointerCancel } = useDirectionalSwipe({
    threshold: swipeThreshold,
    maxDrag,
    onSwipeLeft: onViewTarot,
    onSwipeRight: onContinue,
  })

  return (
    <div className="container archive-result-screen">
      <div className="swipe-stage archive-result-stage" style={styleVars}>
        <div className="swipe-choice-label swipe-choice-left">查看塔罗牌</div>
        <article
          className={`card result-archive-card swipe-card ${dragX !== 0 ? 'dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <div className="archive-symbol">{archiveResult.symbol || '✦'}</div>
          <div className="archive-type">{archiveResult.type_label}</div>
          <p>{archiveResult.description}</p>
        </article>
        <div className="swipe-choice-label swipe-choice-right">补充新牌组</div>
      </div>
    </div>
  )
}
