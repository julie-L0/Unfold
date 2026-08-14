import { useDirectionalSwipe } from '../input/useDirectionalSwipe'

const swipeThreshold = 96
const maxDrag = 156

export function HomeScreen({ hasIncompleteSession, onStart, onResume, onReview }) {
  const { dragX, styleVars, handlePointerDown, handlePointerMove, handlePointerUp, handlePointerCancel } = useDirectionalSwipe({
    threshold: swipeThreshold,
    maxDrag,
    onSwipeLeft: onStart,
    onSwipeRight: onReview,
    rotateDivisor: 18,
  })


  return (
    <div className="container home-screen">
      <div className="home-orbit" />
      <div
        className="home-swipe-stage"
        style={styleVars}
      >
        <div className="swipe-choice-label swipe-choice-left">开始推演</div>
        <button
          className={`home-card ${dragX !== 0 ? 'dragging' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onKeyDown={event => {
            if (event.key === 'Enter' || event.key === ' ') onStart()
          }}
          aria-label="左右滑动选择入口"
        >
          <span className="home-symbol">✦</span>
        </button>
        <div className="swipe-choice-label swipe-choice-right">复盘回顾</div>
      </div>

      {hasIncompleteSession && (
        <button className="home-resume" onClick={onResume}>继续上次推演</button>
      )}
    </div>
  )
}
