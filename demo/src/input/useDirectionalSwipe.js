import { useRef, useState } from 'react'
import { getSwipeIntent, shouldIgnoreInputTarget } from './inputIntent'

function clampDrag(value, maxDrag) {
  return Math.max(-maxDrag, Math.min(maxDrag, value))
}

function getLabelOffset(dragX) {
  return `${Math.min(Math.abs(dragX) / 2, 64)}px`
}

export function useDirectionalSwipe({
  threshold,
  maxDrag,
  ignoreSelector,
  onSwipeLeft,
  onSwipeRight,
  rotateDivisor = 22,
}) {
  const [dragX, setDragX] = useState(0)
  const startXRef = useRef(null)

  const leftOpacity = dragX < 0 ? Math.min(Math.abs(dragX) / threshold, 1) : 0.18
  const rightOpacity = dragX > 0 ? Math.min(dragX / threshold, 1) : 0.18

  const styleVars = {
    '--drag-x': `${dragX}px`,
    '--drag-rotate': `${dragX / rotateDivisor}deg`,
    '--left-opacity': leftOpacity,
    '--right-opacity': rightOpacity,
    '--left-label-offset': dragX < 0 ? getLabelOffset(dragX) : '0px',
    '--right-label-offset': dragX > 0 ? getLabelOffset(dragX) : '0px',
  }

  function resetDrag() {
    startXRef.current = null
    setDragX(0)
  }

  function handlePointerDown(event) {
    if (shouldIgnoreInputTarget(event.target, ignoreSelector)) return
    startXRef.current = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event) {
    if (startXRef.current === null) return
    setDragX(clampDrag(event.clientX - startXRef.current, maxDrag))
  }

  function handlePointerUp() {
    const intent = getSwipeIntent(dragX, threshold)

    if (intent === 'swipe:left') {
      onSwipeLeft?.()
      return
    }

    if (intent === 'swipe:right') {
      onSwipeRight?.()
      return
    }

    resetDrag()
  }

  function handlePointerCancel() {
    resetDrag()
  }

  return {
    dragX,
    styleVars,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    resetDrag,
  }
}
