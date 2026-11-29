# The Fortune Compass

A simple conversation game for two people. Put one phone flat on the table, tap the bottle, and a question washes in from the sea. Read it aloud and talk. No typing, no recording, no scoring.

- **Draw a bottle:** tap the bottle (or the water) to draw a question. Questions never repeat until the whole deck has been used.
- **Whose turn:** each note says who it is for: either of you, or both.
- **Star:** tap the star on a question worth revisiting. Starred questions live in the menu.
- **Choose a sea:** the pill at the top opens the menu, where you can filter by collection. The default is All seas.
- **Turn the note:** the rotate button flips the note upside down for the person across the table.

Names, starred questions and the chosen sea are saved in your browser (localStorage). There is no account and no backend.

## Run locally

Requires [Bun](https://bun.sh) (a `bun.lock` is committed). npm should also work.

```sh
bun install
bun run dev
```

Other scripts: `bun run build`, `bun run test`, `bun run lint`.

## Project structure

| Path | What it is |
| --- | --- |
| `src/routes/index.tsx` | The landing page and the one-screen game |
| `src/components/SeaScene.tsx` | The layered, parallax sea scene |
| `src/lib/fortune-compass.ts` | The question bank (8 collections) and the shuffle logic |
| `src/assets/captain-coastal-hero.png` | Landing page illustration |
| `src/assets/scene/` | Optional sea scene layers (see below) |
| `src/styles.css` | Design tokens and styles |

## The sea scene

The scene is built from ten illustrated layers in `src/assets/scene/` (WebP, about 1 MB in total):

`sky`, `headlands`, `ship`, `waves-mid`, `bottle`, `cork`, `parchment`, `waves-front`, `shoreline`, plus `seal` (the wax seal on each question note).

Layers move at different depths with the pointer and sway gently. To reposition a layer, edit its `.layer-*` rule in `src/styles.css` (values are percentages of the scene). To swap an illustration, replace the file with a transparent WebP or PNG of the same name.

## Adding or editing questions

Questions live in `src/lib/fortune-compass.ts`. Add a line to the matching collection in `expandedQuestionGroups`. Keep questions suitable for two people who are still getting to know each other.

## Deploying to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the default install and build commands, or set them to `bun install` and `bun run build`.
4. Deploy. If the build output targets Cloudflare instead of Vercel, add the environment variable `NITRO_PRESET=vercel` and redeploy.

## Built with

TanStack Start, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Vite.
