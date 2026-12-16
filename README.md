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

## Related portfolio projects

These independent TypeScript prototypes explore adjacent frontend product problems.

- [Meeting Notes Workspace](https://github.com/developerkaren96/meeting-notes-workspace) — Timestamped notes and Markdown export
- [Audio Waveform Editor](https://github.com/developerkaren96/audio-waveform-editor) — Local waveform preview and WAV trimming
- [Live Caption Console](https://github.com/developerkaren96/live-caption-console) — Simulated streaming captions and search
- [Shortcut Kit](https://github.com/developerkaren96/shortcut-kit) — Typed keyboard utilities and an interactive palette
- [Accessible Form Builder](https://github.com/developerkaren96/accessible-form-builder) — Schema editing and accessible validation
- [Design Token Workbench](https://github.com/developerkaren96/design-token-workbench) — Color tokens and contrast checks
- [Data Grid Explorer](https://github.com/developerkaren96/data-grid-explorer) — Windowed rendering for 10,000 records
- [Offline Reading Queue](https://github.com/developerkaren96/offline-reading-queue) — Persistent reading progress
- [Media Upload Workbench](https://github.com/developerkaren96/media-upload-workbench) — Local media queue and simulated transfers
