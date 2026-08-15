# Allam Ghaben — Portfolio

Personal portfolio of Allam Ghaben (علام غبن). React 19 + TanStack Start, server-rendered, built to run as a Cloudflare Worker.

## Art direction

The site is a riso-printed poster you scroll: bone paper stock, near-black
compacted type at trim scale, one electric blue plate, one warm amber plate,
and polished chrome as the only photographic material. A single grain plate
(`.press-grain`) is laid over the whole document so type, artwork and video all
share one press texture instead of looking assembled.

All poster artwork — the extruded blue ribbon, the chrome wave and its beads,
the light filaments — is vector, in `src/components/site/art.tsx`. There are no
raster background assets, so the composition stays sharp at any viewport and
each layer parallaxes on its own.

## Stack

- React 19 + TanStack Start (SSR, file-based routing under `src/routes/`)
- Vite 7 + Bun
- Tailwind CSS v4 (`src/styles.css`), design tokens as CSS custom properties
- GSAP ScrollTrigger + Lenis (scroll effects), three.js available
- Self-hosted webfonts (Archivo variable, Inter Tight, JetBrains Mono, Amiri)
- Deploys as a single Cloudflare Worker (`dist/server/server.js` + `dist/client`)

## Local development

```bash
bun install
bun run dev        # dev server at http://localhost:3000
```

## Build

```bash
bun run build      # typecheck + production build (dist/)
```

`SITE_URL` must be set (or a Vercel domain present) — the sitemap and
`robots.txt` are generated at build time and need an absolute host:

```bash
SITE_URL=https://allam.qd.je bun run build
```

## Deploy to Cloudflare (your own domain)

1. Install wrangler: `bun add -g wrangler` then `wrangler login`.
2. Edit `wrangler.jsonc`: set your worker `name`.
3. Deploy:

```bash
bun run build
wrangler deploy
```

4. In the Cloudflare dashboard, add your custom domain to the Worker
   (Workers & Pages → your worker → Settings → Domains & Routes → Add custom domain).

## Project layout

- `src/routes/index.tsx` — section order (Hero, Ticker, Profile, Manifesto, Reels, Instagram, Footer)
- `src/components/site/sections.tsx` — the sections themselves
- `src/components/site/art.tsx` — the vector poster art (ribbon, chrome, light)
- `src/components/site/SiteEffects.tsx` — scroll rig, reveals, in-view video playback, cursor
- `src/styles.css` — design tokens + poster components
- `src/fonts.css` — generated `@font-face` block (do not edit by hand)
- `public/assets/` — cutout, portrait, reels + their posters, fonts
- `src/app-meta.json` — title, description, favicon, social share image

## Asset scripts

One-off helpers; their output is committed, so they only need re-running when
the source material changes.

```bash
node scripts/fetch-fonts.mjs                    # refresh self-hosted fonts + src/fonts.css
FFMPEG=/path/to/ffmpeg node scripts/make-posters.mjs   # regenerate reel poster stills
```

Reels are delivered muted with `preload="none"` and only start once scrolled
into view, so the poster stills are what the grid shows until then — and what
it keeps showing for anyone whose browser refuses autoplay. Keep new reels
around 3 Mbps with the audio track stripped:

```bash
ffmpeg -i input.mp4 -an -c:v libx264 -profile:v high -preset slow -crf 25 \
  -pix_fmt yuv420p -movflags +faststart public/assets/reels/reel-N.mp4
```

The hero cutout is trimmed to its alpha bounds — leaving transparent margin in
the file means CSS sizes the margin rather than the subject, which makes the
figure render far smaller than the height you asked for.
