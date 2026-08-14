export {
  CHOICE_DIRECTIONS,
  SUPPLEMENTAL_DIRECTIONS,
  DEFAULT_GESTURE_CONFIG,
  clamp01 as clampGestureStrength,
  speedToStrength,
  createChoiceGesture,
  createSupplementalGesture,
  mapChoiceGestureToCardStyle,
  canSubmitSupplementalText,
  mapSupplementalGestureToIntent,
} from './gesture.js'

export {
  DEFAULT_HEART_CONFIG,
  clamp01 as clampHeartIntensity,
  normalizeSignalQuality,
  mapHeartRateToGuidance,
  guidanceToRingStyle,
} from './heart.js'
