# Unfold Hardware Adaptation

## Goal

Use ESP32 + PAJ7620U2 + MAX30102 as a physical interaction layer for the current Unfold web MVP.

The hardware layer should not replace the web app. The first prototype should keep the React site running normally and send simple gesture or sensor signals into the page.

## Current Decision

- PAJ7620U2 handles ritual gesture control.
- MAX30102 provides heart-rate-derived guidance intensity for the breathing ring.
- Hardware work stays isolated from `demo/` until the protocol is stable enough to connect.

## Documents

- [Beginner Bring-up Guide](beginner-bringup-guide.md): step-by-step wiring, Arduino IDE setup, serial monitor, and sensor validation.
- [Gesture Control](gesture-control.md): gesture modes and speed-threshold mapping.
- [Heart Rate Guidance](heart-rate-guidance.md): heart rate interpretation and breathing ring behavior.
- [Protocol Draft](protocol-draft.md): draft event shapes between ESP32 and browser.

## Code

- [web-adapter](web-adapter/): pure JavaScript mapping utilities for gestures and heart-rate guidance.
- [web-debug](web-debug/): standalone debug page for testing gesture thresholds and breathing-ring intensity without touching the main app.

Run the debug page from the project root:

```bash
python3 -m http.server 5174
```

Then open:

```txt
http://localhost:5174/hardware/web-debug/
```

## Implementation Direction

First prototype assumption:

```txt
ESP32 reads sensors
  -> maps gesture / heart-rate state
  -> sends compact events to browser
  -> browser maps events to existing UI actions
```

Preferred early transport is still undecided. BLE Keyboard is simplest for gesture-only testing. Web Bluetooth or BLE UART is more suitable when continuous heart-rate intensity needs to reach the page.
