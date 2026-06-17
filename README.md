# ARTÉ — homepage clone

Visually faithful clone of an art-collection homepage layout, built with Next.js 14 (App Router), TypeScript, and Tailwind. All copy is original; images are generic Unsplash placeholders.

## Run

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Stack

- Next.js 14 (App Router) · React 18 · TypeScript
- Tailwind v3 + CSS variables for the design tokens
- `next/font` with Inter (base) and Manrope (display)

## Design tokens

Colour scale and spacing scale live in `app/globals.css` and `tailwind.config.ts`:

- `ink #222` · `ink-soft #373737` · `bone #f6f6f6` · `line #ebebeb` · `accent #000060`
- size scale: 4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 56 / 64 / 80 / 100 / 124 / 164 / 200 / 224 / 360
- container: `max-width 1800px`, padding `min(5vw, calc(2.5vw + 24px))`

## Sections

`Header` · `Hero` · `IntroBlock` · `ExhibitionsSection` · `ArtLabSection` (dark) · `CollectionSection` (bone) · `StoriesSection` · `NewsletterStrip` · `Footer` (dark + marquee)

## Swap real assets

Replace Unsplash URLs in `components/*Section.tsx` with your own image paths under `public/`.
