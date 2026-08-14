import { useDirectionalSwipe } from '../input/useDirectionalSwipe'

const swipeThreshold = 88
const maxDrag = 148

export function ConfirmCard({ summary, onConfirm, onReject }) {
  const { dragX, styleVars, handlePointerDown, handlePointerMove, handlePointerUp, handlePointerCancel } = useDirectionalSwipe({
    threshold: swipeThreshold,
    maxDrag,
    onSwipeLeft: onConfirm,
    onSwipeRight: onReject,
  })

  return (
    <div className="container flow-screen">
      <div
        className="swipe-stage confirm-swipe-stage"
        style={styleVars}
      >
        <div className="swipe-choice-label swipe-choice-left">是的，是这样</div>
        <div
          className={`card swipe-card confirm-card ${dragX !== 0 ? 'dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <p className="confirm-text">{summary}</p>
        </div>
        <div className="swipe-choice-label swipe-choice-right">不是，重新说</div>
      </div>
    </div>
  )
}
