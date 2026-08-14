# Heart Rate Guidance

## Hardware

Sensor: MAX30102

Controller: ESP32

## Product Interpretation

MAX30102 should not be treated as a clinical anxiety detector.

For Unfold, heart rate is only a rough tension signal used to adjust breathing guidance intensity.

```txt
heart rate higher or less stable
  -> stronger breathing guidance

heart rate lower or more stable
  -> lighter breathing guidance
```

The product should not tell the user that they are anxious, unsafe, abnormal, or in danger.

## Breathing Ring Behavior

Heart rate should influence how strongly the breathing ring anchors attention.

Higher guidance intensity can mean:

```txt
- slightly brighter breathing ring
- clearer ring boundary
- more legible rhythm
- stronger visual focus around the card
- more stable and easier-to-follow breathing cadence
```

It should not mean:

```txt
- faster flashing
- red warning color
- alarm-like state
- medical-style status display
- text such as "you are anxious" or "heart rate is too high"
```

## Suggested Mapping

Use a derived value instead of raw heart rate in the UI:

```ts
type HeartGuidanceEvent = {
  bpm: number
  guidanceIntensity: number // 0..1
  signalQuality: 'poor' | 'ok' | 'good'
}
```

Initial visual mapping:

```txt
guidanceIntensity 0.00 - 0.30:
  low ring opacity
  slow and subtle breathing light

guidanceIntensity 0.30 - 0.70:
  normal ring opacity
  clear breathing rhythm

guidanceIntensity 0.70 - 1.00:
  stronger opacity
  clearer edge
  stable, non-urgent rhythm
```

## Calibration Assumption

Raw heart rate differs by person. Avoid fixed product claims such as "90 bpm means anxious".

Prototype approach:

```txt
1. collect a short baseline after the user places finger on MAX30102
2. compare current heart rate and short-term variability against that baseline
3. output guidanceIntensity, not anxiety score
```

## Open Questions For Device Testing

- How noisy MAX30102 readings are in the physical setup.
- Whether finger placement is stable during gesture interaction.
- Whether heart-rate updates should be smoothed over 5, 10, or 15 seconds.
- Whether guidance intensity should react immediately or change slowly to preserve ritual calm.
