# Contributing

Thanks for helping make Hangul clearer and more accurate.

## Before you start

- Open an issue before making a large visual, architectural, or curriculum
  change.
- Keep pull requests focused on one coherent improvement.
- Cite a reliable language or standards reference for factual lesson changes.
- Do not add generated reference artifacts, unlicensed media, or learner data.

## Development

Use Node.js 22 and install the locked dependencies:

```sh
npm ci
npm run dev
```

Before opening a pull request, run:

```sh
npm run lint
npm run build
```

Include a short explanation of the learner-facing change. Add before-and-after
screenshots for visual work, and test interactive changes with a keyboard as
well as a pointer.

## Audio contributions

Audio recordings must include their source, license, speaker consent, and the
Korean text they pronounce. Please describe who reviewed the pronunciation.
Do not replace the browser-voice fallback with recordings of uncertain origin.
