export const DEFAULT_HEART_CONFIG = {
  minBpm: 45,
  maxBpm: 150,
  baselineWindowBpm: 8,
  variabilityWeight: 0.35,
  poorSignalDecay: 0.08,
}

export function clamp01(value) {
  if (!Number.isFinite(value)) return 0
  return Math.min(1, Math.max(0, value))
}

export function normalizeSignalQuality(signalQuality) {
  if (signalQuality === 'good' || signalQuality === 'ok' || signalQuality === 'poor') {
    return signalQuality
  }
  return 'ok'
}

export function mapHeartRateToGuidance({
  bpm,
  baselineBpm = 78,
  variability = 0,
  previousIntensity = 0.35,
  signalQuality = 'ok',
  config = {},
} = {}) {
  const merged = { ...DEFAULT_HEART_CONFIG, ...config }
  const quality = normalizeSignalQuality(signalQuality)

  if (!Number.isFinite(bpm) || bpm < merged.minBpm || bpm > merged.maxBpm) {
    return {
      bpm,
      baselineBpm,
      guidanceIntensity: previousIntensity,
      signalQuality: quality,
      status: 'invalid_bpm',
    }
  }

  if (quality === 'poor') {
    return {
      bpm,
      baselineBpm,
      guidanceIntensity: clamp01(previousIntensity - merged.poorSignalDecay),
      signalQuality: quality,
      status: 'poor_signal',
    }
  }

  const elevation = clamp01((bpm - baselineBpm + merged.baselineWindowBpm) / 42)
  const variabilityFactor = clamp01(variability / 18) * merged.variabilityWeight
  const rawIntensity = clamp01(0.18 + elevation * 0.62 + variabilityFactor)
  const smoothed = previousIntensity * 0.72 + rawIntensity * 0.28

  return {
    bpm,
    baselineBpm,
    guidanceIntensity: clamp01(smoothed),
    signalQuality: quality,
    status: 'ok',
  }
}

export function guidanceToRingStyle(guidanceIntensity) {
  const intensity = clamp01(guidanceIntensity)

  const ringScale = 0.96 + intensity * 0.05

  return {
    '--guidance-intensity': intensity.toFixed(3),
    '--ring-opacity': (0.24 + intensity * 0.52).toFixed(3),
    '--ring-opacity-mid': (0.16 + intensity * 0.34).toFixed(3),
    '--ring-opacity-low': (0.1 + intensity * 0.22).toFixed(3),
    '--ring-blur': `${Math.round(18 + intensity * 20)}px`,
    '--ring-scale-min': (ringScale * 0.96).toFixed(3),
    '--ring-scale-max': (ringScale * 1.02).toFixed(3),
    '--ring-border-alpha': (0.26 + intensity * 0.44).toFixed(3),
    '--card-glow-alpha': (0.18 + intensity * 0.22).toFixed(3),
  }
}
