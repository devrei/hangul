# Hangul

A visual, interactive introduction to the Korean alphabet. Hangul teaches the
logic behind Korean syllable blocks before asking learners to memorize them.

The project is deliberately small: three focused lessons and a syllable
builder that composes real Unicode characters. It is also a portfolio example
of a statically generated learning experience built with the Next.js App
Router.

## What learners can do

- Explore how consonant shapes relate to the mouth
- See how vowel orientation determines a block's layout
- Read initial, medial, and optional final letters in sound order
- Compose valid Hangul syllables with an interactive builder
- Hear letter names, examples, and composed syllables
- Share lessons with rich social previews and canonical URLs
- Switch among English, Korean, Tagalog, Mexican Spanish, and Cebuano

## Audio

Pronunciation previews use the browser's
[Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
with Korean selected as the requested language. The exact voice comes from the
visitor's browser and operating system, so availability and pronunciation
quality vary. The controls disable themselves when speech synthesis is not
available.

This is an intentional first-release fallback, not a substitute for a
reviewed native-speaker recording set. Recorded clips can be added later once
their speaker consent, accuracy, and license are documented.

## Built with

- Next.js 16 App Router
- React 19 and TypeScript
- CSS Modules
- Static generation with `generateStaticParams`
- Unicode Hangul syllable composition

The app has no server-side runtime requirement. `next build` exports the site
as HTML, CSS, and JavaScript in `out/`.

English uses the root routes. The four translated editions are statically
generated under `/ko`, `/tl`, `/es-mx`, and `/ceb`, including every lesson and
the interactive builder. A footer disclosure identifies the AI-generated
translations.

Search and sharing metadata—including canonical links, Open Graph and Twitter
cards, structured data, a sitemap, a web manifest, and branded app icons—is
generated with the static site.

## Local development

Use Node.js 22 and npm.

```sh
npm install
npm run dev
```

Open <http://localhost:3000>.

## Quality checks

```sh
npm run lint
npm run build
```

Pull requests run both checks in GitHub Actions. A successful build also
verifies that the home page and all three lesson paths can be statically
generated.

## Project structure

```text
src/
├── app/                    # App Router pages, layouts, and styles
│   └── learn/[lesson]/     # Statically generated lesson route
├── components/             # Syllable builder and audio control
└── lib/lessons.ts          # Typed lesson content
```

## Deploying

Pushes to `main` deploy the static export to GitHub Pages at
<https://devrei.github.io/hangul/>. The deployment workflow reads the
repository subpath from GitHub Pages and passes it to Next.js as the build-time
`basePath`; local development continues to run at `/`.

The generated `out/` directory can also be uploaded to another static host.
When hosting at a different subpath, set `PAGES_BASE_PATH` during the build.

## Content references

The lesson explanations are informed by the National Institute of Korean
Language's pages on
[consonant principles](https://www.korean.go.kr/eng_hangeul/principle/002.html)
and [vowel principles](https://www.korean.go.kr/eng_hangeul/principle/003.html),
plus [The Unicode Standard's Hangul section](https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-18/).
Reference links also appear beside the relevant lesson content.

The original generated exploration files are treated as private design
context and are not part of this repository.

## Contributing

Small, focused improvements are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md)
before opening a pull request. For security reports, follow
[SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © 2026 reah
