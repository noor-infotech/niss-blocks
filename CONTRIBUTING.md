# Contributing to NISS Blocks

Thank you for considering a contribution.

## How to contribute

1. Fork this repository.
2. Create a branch from `main`.
3. Make your change — ideally one block per pull request.
4. Test it locally: open `index.html` (or run `python3 -m http.server 8000`), check your block appears, its preview loads, and the HTML / React / Prompt tabs all load.
5. Open a pull request against `main`, describing what you added or fixed and how you tested it.

## Adding a new block

See [docs/block-spec.md](docs/block-spec.md).

1. Create a folder: `blocks/<category>/<block-id>/`, for example `blocks/features/features-grid/`.
2. Add all of these files:
   - `preview.webp` — a real preview image, not an empty file
   - `html.html` — self-contained HTML for the block
   - `react.tsx` — the React version
   - `prompt.md` — the AI prompt that describes the block
   - `meta.json` — block metadata, as described in the spec
3. Add exactly one entry to `data/blocks.json` with the same `id`, `category`, `title` and file paths.
4. Do not add a `blocks.json` entry for a block whose files do not exist yet.

## What we accept

- New blocks that follow the spec above, with a working preview.
- Bug fixes, for example a broken preview or a code tab that fails to load.
- Documentation fixes.

## What we do not accept without discussion first

- A new category or a redesign of the site — open an issue first.
- Blocks copied from another project without checking their license.
- Placeholder or AI-generated preview images presented as real screenshots.

## Reporting a bug

Open an issue with: what you clicked, what you expected, and what happened instead. A screenshot and your browser help.
