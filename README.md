# The Fortune Compass

A simple conversation game for two people. Put one phone flat on the table, tap the bottle, and a question washes in from the sea. Read it aloud and talk. No typing, no recording, no scoring.

- **Draw a bottle:** tap the bottle (or the water). Questions don't repeat until the deck is used up.
- **Whose turn:** each note says who it is for: either of you, or both of you.
- **Star:** tap the star on a question worth revisiting. Starred questions live in the menu.
- **Choose a sea:** the pill at the top opens the menu to filter by collection (default: All seas), reopen starred questions and rename the sailors.
- **Turn the note:** flips the note upside down for the person across the table.

Names, starred questions and the chosen sea are saved in the browser (localStorage). No account, no backend.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` type-checks and produces `dist/`.

## Structure

```
src/
  main.tsx            entry point
  App.tsx             welcome screen <-> game
  config.ts           default names, intro text, timings (personalisation layer)
  data/               types, the 8 categories, the question bank
  lib/                pure logic: deck.ts (shuffle/draw/turn), storage.ts
  hooks/useCompass.ts all game state and the draw sequence
  components/         Welcome, Game, SeaScene, QuestionNote, TurnNeedle, MenuSheet, BrandCompass
  assets/scene/       the ten illustrated layers (WebP)
  assets/hero.png     optional landing illustration (not included)
  styles/             tokens, base, welcome, game, scene
```

## Customising

- **Names and intro text:** `src/config.ts`, or the in-app menu for names.
- **Questions:** append a string to the end of a list in `src/data/questions.ts`.
- **Landing illustration:** save an image as `src/assets/hero.png` (or `.jpg` / `.webp`). Until then the sea art is used.
- **Scene layout:** each layer's position is one `.layer-*` rule in `src/styles/scene.css`.
- **Colours:** `src/styles/tokens.css`.

## Deploy to Vercel

Push to GitHub, import the repo in Vercel. It is a standard Vite app: build command `npm run build`, output directory `dist`.
