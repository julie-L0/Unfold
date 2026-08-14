import { useState } from 'react'
import { useDirectionalSwipe } from '../input/useDirectionalSwipe'

const swipeThreshold = 88
const maxDrag = 148

export function VariableCard({ card, currentIndex, totalCount, customInput, onCustomInputChange, onChoice, onExit }) {
  const [showCustomInput, setShowCustomInput] = useState(false)
  const { dragX, styleVars, handlePointerDown, handlePointerMove, handlePointerUp, handlePointerCancel } = useDirectionalSwipe({
    threshold: swipeThreshold,
    maxDrag,
    ignoreSelector: 'button, input',
    onSwipeLeft: () => onChoice('left'),
    onSwipeRight: () => onChoice('right'),
  })

  function handleCardDoubleClick(event) {
    if (event.target.closest('button, input')) return
    setShowCustomInput(true)
  }

  function handleCustomChoice() {
    onChoice('custom')
    setShowCustomInput(false)
  }

  return (
    <div className="container flow-screen">
      <button className="flow-exit" onClick={onExit}>退出</button>
      <div
        className="variable-swipe-stage"
        style={styleVars}
      >
        <div className="swipe-choice-label swipe-choice-left">{card.left_text}</div>
        <div
          className={`card variable-card ${dragX !== 0 ? 'dragging' : ''}`}
          onDoubleClick={handleCardDoubleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <h3 className="card-title">{card.title}</h3>
          {showCustomInput ? (
            <div className="custom-row">
              <input
                value={customInput}
                onChange={event => onCustomInputChange(event.target.value)}
                placeholder="补充你的情况..."
                autoFocus
              />
              <button onClick={handleCustomChoice} disabled={!customInput.trim()}>✓</button>
            </div>
          ) : (
            <div className="custom-hint">双击卡面补充信息</div>
          )}
          <div className="progress">{currentIndex + 1} / {totalCount}</div>
        </div>
        <div className="swipe-choice-label swipe-choice-right">{card.right_text}</div>
      </div>
    </div>
  )
}
