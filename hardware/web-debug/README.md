# Hardware Web Debug

Standalone browser debug page for Unfold hardware signals.

It does not import or modify the main `demo/` app.

## Run

From the project root:

```bash
python3 -m http.server 5174
```

Open:

```txt
http://localhost:5174/hardware/web-debug/
```

A local server is recommended because the page imports ES modules from `hardware/web-adapter/`.

## Controls

- Gesture mode: choose between推演选择 and补充输入.
- Direction buttons or keyboard arrow keys trigger gesture events.
- Speed slider simulates PAJ7620U2 gesture speed.
- BPM, baseline, variability, and signal quality simulate MAX30102-derived guidance input.

## Current Rules

推演选择 mode:

```txt
left / right / up -> preview or confirm one of three choices based on speed threshold
down -> ignored
```

补充输入 mode:

```txt
up -> enter input mode
down -> submit text only after input mode has been entered and text exists
```
