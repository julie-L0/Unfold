import { useState } from 'react'
import { useDirectionalSwipe } from '../input/useDirectionalSwipe'

const swipeThreshold = 88
const maxDrag = 148

export function MilestoneCard({ extraConcern, onExtraConcernChange, onContinue, onAddConcern, onEnd }) {
  const [showInput, setShowInput] = useState(false)
  const { dragX, styleVars, handlePointerDown, handlePointerMove, handlePointerUp, handlePointerCancel } = useDirectionalSwipe({
    threshold: swipeThreshold,
    maxDrag,
    ignoreSelector: 'button, textarea',
    onSwipeLeft: () => {
      if (showInput && extraConcern.trim()) {
        onAddConcern()
        return
      }

      onContinue()
    },
    onSwipeRight: onEnd,
  })

  function handleCardDoubleClick(event) {
    if (event.target.closest('button, textarea')) return
    setShowInput(true)
  }

  return (
    <div className="container flow-screen">
      <div
        className="variable-swipe-stage milestone-swipe-stage"
        style={styleVars}
      >
        <div className="swipe-choice-label swipe-choice-left">加入新卡组</div>
        <div
          className={`card milestone milestone-card ${dragX !== 0 ? 'dragging' : ''}`}
          onDoubleClick={handleCardDoubleClick}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <p>我们已经梳理了一些前提条件</p>
          {showInput ? (
            <div className="milestone-input">
              <textarea
                value={extraConcern}
                onChange={event => onExtraConcernChange(event.target.value)}
                placeholder="写下刚刚浮现出的另一个担心..."
                rows={4}
                autoFocus
              />
              <div className="custom-hint">左滑汇入卡组</div>
            </div>
          ) : (
            <div className="custom-hint">双击卡面补充信息</div>
          )}
        </div>
        <div className="swipe-choice-label swipe-choice-right">查看结果</div>
      </div>
    </div>
  )
}
