<div align="center">

<picture>
  <img src="public/favicon.svg" alt="kabootr" width="72" height="72" />
</picture>

# kabootr.studio

**Local-first tools, delivered by pigeon.**

A studio of tiny, browser-only tools. Edit images, slice PDFs, and more — without ever uploading a file to a server.

[Live site](https://kabootr.studio) · [Pixel](https://pixel.kabootr.com) · [PDF](https://pdf.kabootr.com)

</div>

---

## What is kabootr?

**kabootr** (a stylized take on **कबूतर**, Hindi for *pigeon*) is a small collection of single-purpose web tools. Every tool runs entirely in your browser — no upload, no signup, no servers handling your files.

The name comes from the homing pigeon. It carries your data straight back to you, never to a middleman.

### Why local-first?

- **Privacy by construction.** Your file never leaves your machine. There's nothing to leak, sell, or train on.
- **No friction.** Open a tool, do the thing, close the tab. No accounts, no popovers asking for your work email.
- **Instant.** No upload progress bars, no "processing on our servers". Edits happen the moment you click.
- **Verifiable.** Every tool is open source. Read the code, audit the privacy claims, host it yourself.

---

## The flock

| Tool | Status | Description |
|------|--------|-------------|
| [Pixel](https://pixel.kabootr.com) | Live | Browser-native image editor — crop, resize, compress, convert, recolor |
| [PDF](https://pdf.kabootr.com) | Live | Merge, split, rotate, and compress PDFs locally |
| _more in flight_ | Soon | QR generator, color picker, Markdown converter, CSV cleaner, … |

Got an idea? Tell me at [hello@kabootr.studio](mailto:hello@kabootr.studio).

---

## This repo

This repo is the **studio landing page** — the catalog that lists every tool. Each tool lives in its own repo and is served from its own subdomain.

### Stack

- [Astro 6](https://astro.build) — static-site generation, islands architecture
- [Tailwind CSS v4](https://tailwindcss.com) via [`@tailwindcss/vite`](https://www.npmjs.com/package/@tailwindcss/vite)
- [React 19](https://react.dev) via [`@astrojs/react`](https://www.npmjs.com/package/@astrojs/react) — wired for interactive islands when needed
- Deployed to [Cloudflare Workers](https://developers.cloudflare.com/workers/) via [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)

### Project structure

```text
.
├── public/                     # Static assets (favicon)
├── src/
│   ├── components/
│   │   ├── icons/              # Per-tool icons (Pixel, PDF, Sparkle, Mail)
│   │   ├── FAQ.astro
│   │   ├── Features.astro      # "Why kabootr" section
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── Navbar.astro
│   │   ├── PigeonMark.astro    # The brand glyph (SVG)
│   │   ├── ToolCard.astro      # Reusable bento card
│   │   ├── ToolsGrid.astro     # The flock layout
│   │   └── Wordmark.astro
│   ├── layouts/
│   │   └── Layout.astro        # <html>, meta, fonts, OG tags
│   ├── pages/
│   │   └── index.astro         # Composes all sections
│   └── styles/
│       └── global.css          # Tailwind v4 @theme tokens + utilities
├── astro.config.mjs
├── wrangler.jsonc              # Cloudflare Workers config
└── package.json
```

---

## Run it locally

> Requires Node ≥ 22.12 and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

Open [http://localhost:4321](http://localhost:4321).

### Commands

| Command         | What it does                                       |
| :-------------- | :------------------------------------------------- |
| `pnpm dev`      | Astro dev server with HMR                          |
| `pnpm build`    | Build to `./dist/` (static)                        |
| `pnpm preview`  | Run `wrangler dev` against the build               |
| `pnpm deploy`   | Build + `wrangler deploy` to Cloudflare Workers    |

---

## Deploy

This site is fully static — Cloudflare Workers serves `dist/` directly via the Workers Static Assets binding configured in [`wrangler.jsonc`](./wrangler.jsonc). No Worker code, no cold starts, no runtime cost beyond what static hosting needs.

First time:

```sh
pnpm wrangler login
pnpm deploy
```

Then point a custom domain (`kabootr.studio`) at the Worker in the Cloudflare dashboard.

---

## Adding a new tool

Each tool gets a card in [`src/components/ToolsGrid.astro`](src/components/ToolsGrid.astro). Add a new `<ToolCard>` with:

- `name` — display name
- `domain` — subdomain shown under the title (e.g. `qr.kabootr.com`)
- `description` — one to two sentences
- `href` — link to the tool, or omit for "Soon"/"Idea" cards
- `accentFrom` / `accentTo` — hex colors for the icon gradient + corner glow
- `tag` — `"Live"`, `"Beta"`, `"Soon"`, or `"Idea"`
- `span` — Tailwind class for grid placement (e.g. `lg:col-span-3`)
- `featured` — bigger heading + padding, for the hero card
- A slotted icon — drop a 26–28px SVG into [`src/components/icons/`](src/components/icons/) and pass it as `<YourIcon slot="icon" />`

Then add a matching entry to the footer link list in [`src/components/Footer.astro`](src/components/Footer.astro).

---

## Design tokens

All design tokens live in [`src/styles/global.css`](src/styles/global.css) under the Tailwind v4 `@theme` block:

- **Surfaces** — `bg`, `surface`, `surface-2`, `surface-3`, `border`, `border-strong`
- **Text** — `text`, `muted`, `subtle`
- **Sunset accents** — `peach`, `coral`, `pink`, `magenta` (the brand gradient)
- **Per-tool accents** — used directly via hex props on `<ToolCard>` so each card can have its own personality

Custom utilities: `.text-sunset`, `.bg-sunset`, `.glow-sunset`, `.grain`, `.ring-inset-soft`.

---

## License

MIT. Use any of this however you like.

---

<sub>Built with care · कबूतर always finds its way home.</sub>
