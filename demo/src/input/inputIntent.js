export const InputIntent = {
  SwipeLeft: 'swipe:left',
  SwipeRight: 'swipe:right',
  SurfaceActivate: 'surface:activate',
}

export function getSwipeIntent(dragX, threshold) {
  if (dragX <= -threshold) return InputIntent.SwipeLeft
  if (dragX >= threshold) return InputIntent.SwipeRight
  return null
}

export function shouldIgnoreInputTarget(target, ignoreSelector) {
  return Boolean(ignoreSelector && target?.closest?.(ignoreSelector))
}
