# Dictation Studio

Voice-first text entry with editable transcripts, language selection and a local sample playback.

## Run locally

Requires Node.js 18 or newer and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite.

## Checks

```sh
npm test
npm run build
```

## Implementation

- `app.ts` manages the browser interface and interactions.
- `core.ts` contains typed, independently tested logic.
- `style.css` provides responsive styles and visible keyboard focus.
- `tests.mjs` runs core tests with the Node.js test runner.

## Scope

Speech recognition requires a supported browser and may send audio to its recognition provider. No custom server receives audio.

This is an independent portfolio prototype.
