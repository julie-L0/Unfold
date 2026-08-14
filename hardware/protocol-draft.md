# Protocol Draft

## Purpose

Define the future event shape between ESP32 and the web page without changing the main app yet.

This is a draft for later implementation and device debugging.

## Gesture Events

Choice-mode gesture event:

```json
{
  "type": "gesture",
  "mode": "choice",
  "direction": "left",
  "strength": 0.82,
  "confirmed": true
}
```

Supplemental input submit gesture event:

```json
{
  "type": "gesture",
  "mode": "supplemental_input",
  "direction": "down",
  "action": "submit_text"
}
```

## Heart Guidance Event

```json
{
  "type": "heart_guidance",
  "bpm": 96,
  "guidanceIntensity": 0.72,
  "signalQuality": "good"
}
```

## Event Semantics

- `strength` is derived from PAJ7620U2 gesture speed or a fallback accumulation model.
- `confirmed` means the gesture has crossed the chosen threshold.
- `guidanceIntensity` is a product-level value for UI behavior, not a medical score.

## Transport Options

Gesture-only prototype:

```txt
BLE Keyboard
left  -> ArrowLeft
right -> ArrowRight
up    -> ArrowUp
down  -> ArrowDown or Enter
```

Full sensor prototype:

```txt
BLE UART / Web Bluetooth
send JSON-like compact events to browser
```

Transport is intentionally undecided until hardware debugging starts.
