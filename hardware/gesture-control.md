# Gesture Control

## Hardware

Gesture sensor: PAJ7620U2

Controller: ESP32

## Interaction Principle

Gesture control should feel like physically moving a card, not pressing abstract buttons.

For the推演 page, use gesture speed as the confirmation basis:

```txt
small / slow gesture   -> preview only
strong / fast gesture  -> confirm choice
```

This keeps the Reigns-style card interaction without requiring a separate confirmation gesture for every推演 choice.

## Mode A: 推演 Choice Mode

Used on variable cards and milestone cards where the user is choosing between three branches.

```txt
left gesture  -> choice 1
right gesture -> choice 2
up gesture    -> choice 3
```

Each direction has two phases:

```txt
preview phase:
  gesture speed below threshold
  card moves slightly toward that direction
  corresponding option text becomes visible
  no state is committed

confirm phase:
  gesture speed crosses threshold
  selected choice is committed
  card exits in that direction
  next card or next page appears
```

Suggested frontend event abstraction:

```ts
type GestureDirection = 'left' | 'right' | 'up'

type GestureEvent = {
  mode: 'choice'
  direction: GestureDirection
  strength: number // 0..1, derived from gesture speed
  confirmed: boolean
}
```

Initial threshold proposal:

```txt
0.00 - 0.35 -> ignore or tiny visual movement
0.35 - 0.75 -> preview selected direction
0.75 - 1.00 -> confirm selected direction
```

These numbers are placeholders. Tune them after testing PAJ7620U2 on the real device.

## Mode B: Supplemental Input Mode

This mode is separate from推演 choice mode.

Use it only when the user intentionally enters a writing or补充 state.

```txt
up gesture   -> enter input /补充 page or switch the current card into补充输入态
down gesture -> submit written content, equivalent to tapping the check mark
```

Examples:

```txt
home page:
  up -> enter input page

推演 card:
  up -> enter补充输入态 when the card supports free-text补充

input or补充 page:
  down -> submit text, if text is present
```

## Important Boundary

Do not use down gesture as mandatory confirmation inside every推演 card choice. In推演 choice mode, confirmation is based on gesture speed threshold.

Down gesture is not a global confirm. It is only valid after the user has entered input or补充 mode and has written content to submit.

## Open Questions For Device Testing

- Whether PAJ7620U2 speed/confidence is stable enough for continuous `strength`.
- Whether repeated same-direction detections should accumulate strength if raw speed is not reliable.
- Whether up gesture is comfortable enough for frequent third-choice selection.
- Whether accidental up/down recognition happens when users intend left/right.
