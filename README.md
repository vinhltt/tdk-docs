# TDK Docs

Astro Starlight site for the public TiHon Development Kit guide mirror.

English guide pages live at root routes. Vietnamese pages live under `/vi/`; untranslated Vietnamese routes fall back to English through Starlight.

## Commands

```bash
npm install
npm run sync:guides
npm run check:guides
npm run check
npm run site:generate
npm run preview
```

`sync:guides` reads source files from the sibling TDK checkout at `../tdk/.specify/docs/guides` and writes the generated English mirror to `src/content/docs/`. The generated files are committed so build and deploy do not require the sibling TDK checkout.

`check:guides` compares the committed mirror with the source checkout. It is a manual drift check, not a deploy blocker.

## Translation Workflow

Add Vietnamese translations by creating a matching file under `src/content/docs/vi/`.

Examples:

```text
src/content/docs/command-reference.md
src/content/docs/vi/command-reference.md

src/content/docs/scenarios/01-full-feature-development.md
src/content/docs/vi/scenarios/01-full-feature-development.md
```

Keep the same slug and preserve `generated_from` metadata when translating a generated source page. Do not edit generated English mirror files directly; update source guides in the TDK repo and run `npm run sync:guides`.

## Deployment

GitHub Pages deploys from this repo with GitHub Actions. The site uses:

```js
site: 'https://vinhltt.github.io'
base: '/tdk-docs'
```

In repository settings, set Pages source to GitHub Actions.
