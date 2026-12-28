# Free Creator Stack

**Make anything. Pay nothing.**

Live site: **[michalogene.github.io/free-creator-stack](https://michalogene.github.io/free-creator-stack/)**  
Repository: **[github.com/Michalogene/free-creator-stack](https://github.com/Michalogene/free-creator-stack)**

A curated, static directory of genuinely free creative tools and ordered workflows for **3D & Worlds**, **Film & Motion**, **Design & Illustration**, and **Game Development**.

![Free Creator Stack social preview](./public/og-image.png)

## What It Includes

- **4 curated, ordered workflows** (`01` → `04`) covering each stage from first concept to final output, with inline expandable alternatives for every step:
  - **3D & Worlds**: Blender → ambientCG → [Cloud Atlas](https://michalogene.github.io/cloud-atlas/) → Blender Cycles
  - **Film & Motion**: DaVinci Resolve → Friction → Audacity → HandBrake
  - **Design & Illustration**: Penpot → Inkscape → Krita → Google Fonts
  - **Game Development**: Godot Engine → Pixelorama → Tiled → LMMS
- **55 verified free tools & resources** across all four categories (every count on the page is computed dynamically from `src/data/catalog.ts`):
  - `3D & Worlds`: 15
  - `Film & Motion`: 13
  - `Design & Illustration`: 14
  - `Game Development`: 13
- **Honest license and free-access labels** clearly distinguishing 100% free & open-source software (`FREE` + `OPEN SOURCE`), public-domain assets (`FREE` + `CC0`), freeware (`FREE`), and tools with optional paid tiers, cloud plans, or revenue royalties (`OPTIONAL PAID`, `FREE TIER`, `ROYALTY > $1M`).
- **Instant full-library search & filters** by category, license/access model, and platform (`Windows`, `macOS`, `Linux`, `Web`, `Android`) plus `/` keyboard search shortcut.
- **Shareable stack & filtered view links** synchronized via URL query parameters (e.g. `?stack=3d-worlds`, `?stack=film-motion`, or `?stack=game-development&cat=game-development&access=open-source#library`).
- **100% static architecture**: zero backend, zero accounts, zero API keys, zero analytics/tracking, and zero hosting cost.

## Local Development

Requires Node.js 20+.

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
# Validate catalog uniqueness, HTTPS links, workflow references, and counts
npm run verify

# Type-check and build production static bundle into ./dist
npm run build

# Preview the built static site locally
npm run preview
```

## Deploying to GitHub Pages

This project deploys automatically to GitHub Pages via `.github/workflows/deploy.yml` whenever commits are pushed to `main` (with relative asset paths `base: './'` in `vite.config.ts`).

## License

The Free Creator Stack source code is licensed under the [MIT License](./LICENSE). All listed third-party tools, trademarks, and external resources remain the property of their respective authors and are governed by their individual licenses.

## Catalog Standards

Every resource in `src/data/catalog.ts` follows four rules:

1. **Direct official links only** — no affiliate links, no tracking redirects, no paid placements.
2. **Genuinely usable for free** — no 7-day trials or watermarked exports disguised as free tools.
3. **Transparent optional paid disclosures** — if a tool offers a paid Studio/Pro upgrade, cloud tier, or revenue royalty threshold, it is labeled explicitly and explained in `accessNote`.
4. **No invented counts or claims** — every displayed total and category count is derived directly from the catalog data.

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages static deployment workflow
├── index.html                     # Entry HTML with Open Graph & X card metadata
├── public/
│   ├── favicon.svg                # Geometric brand mark
│   ├── og-image.png               # 1200×630 social preview image
│   └── images/                    # Cohesive editorial stack illustrations
├── scripts/
│   └── verify-catalog.mjs         # Catalog integrity validator
└── src/
    ├── data/
    │   ├── catalog.ts             # 55 verified creator tools & resources
    │   ├── config.ts              # Site metadata & repository URL
    │   ├── stacks.ts              # 4 ordered goal workflows
    │   └── types.ts               # TypeScript schema
    ├── styles/
    │   └── main.css               # Editorial design system & responsive layout
    ├── ui/
    │   ├── icons.ts               # Crisp monochrome SVG marks & UI icons
    │   ├── render.ts              # Semantic HTML renderers & dynamic counts
    │   └── urlState.ts            # Shareable URL state serialization
    └── main.ts                    # Event handling, search, filters, clipboard
```
