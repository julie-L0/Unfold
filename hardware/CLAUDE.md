# Hardware Directory Guidelines

## Scope

This directory contains hardware adaptation notes for the Unfold physical prototype.

Hardware work must stay isolated from the main React demo unless explicitly requested. Do not change `demo/` files from this directory's work.

## Target Hardware

- ESP32 as the controller
- PAJ7620U2 for gesture recognition
- MAX30102 for heart-rate-derived breathing guidance

## Documentation Rules

- Keep hardware protocol, gesture mapping, and sensor interpretation in separate documents when they grow.
- Treat all sensor mappings as prototype assumptions until tested on the real device.
- Do not store API keys, Wi-Fi credentials, Bluetooth pairing secrets, or local device identifiers in this directory.

## Product Boundary

The hardware layer should adapt the existing Unfold ritual interaction. It should not introduce medical diagnosis, anxiety scoring, alerts, or clinical language.
