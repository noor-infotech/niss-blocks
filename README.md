# NISS Blocks

Open-source collection of modern website blocks — with HTML, React and AI prompts.

Browse the blocks, preview them, and copy the code you need. No build step, no sign-up.

> **Live demo:** https://noor-infotech.github.io/niss-blocks/
>
> **Status, 9 December 2026:** 1 hero block is available today. A second hero block exists in the repository (`blocks/hero/1/`, a light animated hero, HTML only) but is not listed in the catalogue yet, because its React and prompt files do not exist. The other categories listed below are planned, not yet built — see [Roadmap](#roadmap).

## Available blocks

| Block | Category | HTML | React | AI prompt |
|---|---|---|---|---|
| Modern SaaS Hero — dark navy hero with badge, headline and two CTAs | Hero | Yes | Yes | Yes |

The Modern SaaS Hero preview image (`blocks/hero/modern-saas/preview.webp`) is currently a 1-byte placeholder file, so the site shows a text placeholder for it. A real screenshot is on the roadmap.

![Light Animated Hero preview](blocks/hero/1/preview.webp)

The image above is the light animated hero in `blocks/hero/1/`, which is not yet in the catalogue.

## Features

- Live preview in the browser
- Copy HTML, React or AI prompt for a block
- Search and filter by category
- Save favourites in your browser (local storage only)

## Use it

No installation is needed.

**Option 1 — open it directly:** open `index.html` in a browser.

**Option 2 — local server (recommended):**

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

Click a block, choose the **HTML**, **React** or **AI Prompt** tab, and copy the code.

## Add a block

See [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/block-spec.md](docs/block-spec.md).

Each block lives in its own folder under `blocks/<category>/<block-id>/` and must contain:

- `preview.webp` — a real preview image (not an empty file)
- `html.html`
- `react.tsx`
- `prompt.md`
- `meta.json`

Then add one entry to `data/blocks.json`. Do not add an entry for a block whose files do not exist yet — the site lists every entry in that file, and a missing file shows a broken preview or a failed code load.

## Roadmap

Planned categories, in order:

1. Features Grid
2. Simple Pricing
3. FAQ Accordion
4. CTA Banner
5. Simple Footer
6. Testimonials Grid

These were listed in an earlier version of `blocks.json` before their files existed. They were removed from the catalogue on 9 December 2026 so the site only shows blocks that actually work. They will be added back one at a time, with files, as they are built.

No dates are promised. Progress is tracked in GitHub Issues.

## Project structure

```text
niss-blocks/
├── index.html
├── script.js
├── style.css
├── data/blocks.json
├── docs/block-spec.md
├── blocks/
│   └── hero/
│       ├── modern-saas/     # Modern SaaS Hero (HTML + React + prompt)
│       └── 1/               # Light Animated Hero (HTML only for now)
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── SECURITY.md
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions of new blocks are welcome — one block per pull request, with a real preview image and all four files listed above.

## Security

See [SECURITY.md](SECURITY.md). Report vulnerabilities privately by email — do not open a public issue for them.

## License

MIT License. See [LICENSE](LICENSE).

## Support

- Open an issue in this repository for bugs and questions.
- Website: https://noorinfotech.co.in
- Email: info@noorinfotech.co.in

NISS Blocks is maintained by Noor Infotech & Software Solutions, Malegaon, Maharashtra, India.
