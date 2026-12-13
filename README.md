# MAISON VÉRA — Luxury Fashion Storefront (fa-IR / RTL)

MAISON VÉRA is a luxury fashion e-commerce storefront built with Next.js 16 (App Router). The interface is entirely in Persian (فارسی) and rendered right-to-left (RTL).

## Tech Stack

- **Framework:** Next.js 16.0.7 (App Router, React Server Components, static prerendering)
- **UI:** React 19
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animations:** Motion (`motion` package, v12)
- **Fonts:** Vazirmatn (Persian, via `vazirmatn`), Playfair Display (Latin, via `@fontsource/playfair-display`)
- **Language:** TypeScript 5

## Getting Started

Requirements: Node.js >= 20.11 (the project is built and tested with Node 24) and npm.

```bash
# Install dependencies
npm install

# Start the dev server on http://localhost:3000
npm run dev

# Create a production build
npm run build

# Serve the production build on http://localhost:3000
npm start
```

No environment variables are required.

## Project Structure

```
app/                     # App Router routes and global styles
  layout.tsx             # Root layout (RTL, fonts, Header/Footer)
  page.tsx               # Home page
  product/[slug]/        # Product detail pages
  collections/[slug]/    # Collection detail pages
  women/ men/ new-arrivals/ collections/   # Category and listing pages
  search/                # Search page
  cart/ wishlist/        # Cart and wishlist pages
components/              # UI components
  motion/                # Animation primitives (Magnetic, Tilt, TextEffect, MorphingDialog, ...)
lib/                     # Product data, price formatting, cart/wishlist store
hooks/                   # Shared React hooks
public/images/           # Static imagery (products, editorial, carousel)
```

## Notes

- The product catalog is defined in `lib/products.ts` (no backend; products, collections and imagery are local).
- Cart and wishlist are client-side and persisted per visitor in `localStorage`.
- `next.config.ts` sets `output: "standalone"`. In addition to `npm start`, a standalone server can be produced: copy `.next/static` to `.next/standalone/.next/static` and `public` to `.next/standalone/public`, then run `node .next/standalone/server.js` (standard Next.js standalone deployment).
- Original photography is referenced under `public/images/products`, `public/images/editorial` and `public/images/carousel`. In a checkout without photography the storefront uses typographic plates rather than issuing requests for files that are not present. `next.config.ts` detects available assets at startup/build; restart dev or rebuild if files are added. See [DESIGN.md](DESIGN.md) for the editorial direction and QA checklist.
