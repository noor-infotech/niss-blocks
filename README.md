# NISS Blocks

Open-source collection of modern website blocks — with HTML, React and AI prompts.

Browse the blocks, preview them, and copy the code you need. No build step, no sign-up.

> **Live demo:** https://noor-infotech.github.io/niss-blocks/
>
> **Status, 17 December 2026:** 10 blocks are available — 2 heroes, features,
> pricing, FAQ, CTA, footer, testimonials and 2 animation blocks. Every block ships with HTML,
> React, an AI prompt and a real preview image.

## Available blocks

| Block | Category | HTML | React | AI prompt |
|---|---|---|---|---|
| Modern SaaS Hero — dark navy hero with badge, headline and two CTAs | Hero | Yes | Yes | Yes |
| Light Animated Hero — light cream hero with animated gradient blobs and stats row | Hero | Yes | Yes | Yes |
| Features Grid — six feature cards with icons in a responsive grid | Features | Yes | Yes | Yes |
| Simple Pricing — three pricing tiers with a highlighted middle plan | Pricing | Yes | Yes | Yes |
| FAQ Accordion — five questions, native details/summary, no JavaScript | FAQ | Yes | Yes | Yes |
| CTA Banner — dark navy call-to-action with headline and two buttons | CTA | Yes | Yes | Yes |
| Simple Footer — light four-column footer with brand and link columns | Footer | Yes | Yes | Yes |
| Testimonials Grid — three quote cards with star ratings | Testimonials | Yes | Yes | Yes |
| Card Shuffle Animation — nine cards stack and spread with a springy stagger | Animation | Yes | Yes | Yes |
| Glass Card Shuffle — draggable testimonial cards scattered on a stage | Animation | Yes | Yes | Yes |

All blocks use inline styles and the system font stack, so they drop into any
page with no build step. The Light Animated Hero additionally loads the Plus
Jakarta Sans font and GSAP for its entrance animations. The two animation
blocks were originally contributed by [@Faizee-Asad](https://github.com/Faizee-Asad)
(PR #2) and completed to the block spec by the maintainers.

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

The first set of categories is complete (17 December 2026): Hero, Features,
Pricing, FAQ, CTA, Footer, Testimonials and Animation. Next ideas, in no promised order:
more hero variants, a navbar/header block, logo cloud, and a contact section.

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
│   ├── hero/
│   │   ├── modern-saas/     # Modern SaaS Hero
│   │   └── 1/               # Light Animated Hero
│   ├── features/features-grid/
│   ├── pricing/simple-pricing/
│   ├── faq/faq-accordion/
│   ├── cta/cta-banner/
│   ├── footer/simple-footer/
│   ├── testimonials/testimonials-grid/
│   └── animation/
│       ├── card-shuffle/       # by @Faizee-Asad (PR #2)
│       └── glass-card-shuffle/ # by @Faizee-Asad (PR #2)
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

Contributors: [@Faizee-Asad](https://github.com/Faizee-Asad) (animation blocks, PR #2).
