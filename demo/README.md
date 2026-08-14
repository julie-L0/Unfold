# Unfold Demo

React + Vite MVP demo for Unfold.

## Setup

Install dependencies:

```bash
npm install
```

Create local env file:

```bash
cp .env.example .env.local
```

Fill in:

```env
VITE_DEEPSEEK_API_KEY=your_deepseek_key
```

The API key is only for local MVP testing. Do not hardcode it in source files, and do not use this frontend-direct setup for public deployment.

## Run

Start dev server:

```bash
npm run dev
```

Main demo:

```txt
http://localhost:5173/
```

Prompt eval page:

```txt
http://localhost:5173/dev
```

## Current app flow

The main demo currently supports:

```txt
input → parse event → confirmation card → variable cards → milestone card → tarot result spread
```

The UI is still a functional prototype. Reigns-style swipe cards, homepage, review timeline, localStorage sessions, and result backfill are not implemented yet.

## Prompt eval page

`/dev` is a hidden development page for prompt testing.

It supports:

- choosing one of 10 built-in scenarios
- editing the input manually
- running the full AI pipeline
- viewing event parsing results
- viewing generated variable cards
- viewing the three-card tarot result
- inspecting raw JSON

The page uses mock choices when generating the final tarot result: it automatically selects the left option for each generated variable card. This is enough for reviewing prompt quality, but it is not a real user path simulation.

## Validation

Run before reporting changes as complete:

```bash
npm run lint
npm run build
```
