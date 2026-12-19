# Rayane Watches — website prototype

A visual prototype of the store's website. The site itself is in French. There are no payments, no backend and no accounts. The cart is a demo only.

## Run it locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev        # → http://localhost:5173
```

Production build (static files you can put on any host, e.g. Netlify, Vercel or an ordinary web host):

```bash
npm run build      # → dist/
npm run preview    # serves dist/ on http://localhost:4173
```

`npm run build:artifact` rebuilds the single-file version that's published as the hosted preview on claude.ai.

## Pages (hash routes, so they work on any static host)

| URL | Page |
|---|---|
| `#accueil` | Homepage |
| `#collections` | Overview of the 4 collection views |
| `#hommes`, `#femmes` | Men / women, with both packaging options |
| `#boite-simple-hommes`, `#boite-simple-femmes` | Boîte simple collection ("L'Essentiel") |
| `#packaging-hommes`, `#packaging-femmes` | Boîte avec packaging collection ("L'Écrin") |
| `#montre-<id>` | Product page, e.g. `#montre-packaging-homme-01` |
| `#contact` | Contact |

## Where to edit things

- **Products, colours, prices, specs:** `src/data/catalog.ts`. It's the only file you need to change to update the catalogue.
  - New watch: add an object to `products`, using the right `collection` (`boite-simple` / `packaging`) and `gender` (`hommes` / `femmes`).
  - New colour: add an entry to that product's `variants`, with its swatch colours (`metal` = case and bracelet, `dial` = dial) and its images.
  - Price: replace `price: null` with a number. The currency is set by `currency` (MAD for now, to be confirmed).
  - Real name: change `name` and set `namePlaceholder: false`.
- **Images:** put them in `public/img/` in two sizes, `name.webp` (about 1100 px wide) and `name-sm.webp` (about 600 px). Reference them as `img/name`.
- **Contact details:** `src/data/site.ts`. Any field left as `null` shows "À venir".
- **Checkout:** `src/lib/cart.tsx` and the "Commander" button in `src/components/CartDrawer.tsx`. Connect the payment provider or WhatsApp ordering there.

## Stack

React 18 + TypeScript + Tailwind CSS 3, built with Vite. The fonts (Bodoni Moda and Jost) are self-hosted through Fontsource. Nothing else.

## Still needed from the business

- Product names (the current ones are placeholders) and prices.
- Real specifications: dimensions, movement, materials, water resistance, warranty.
- Remaining contact details: e-mail, city, opening hours (WhatsApp and Instagram are set).
- Delivery and returns policy.
- Authenticity and origin of the watches. The product photos show third-party brand names on the dials and boxes. The site never names those brands or calls the watches authentic. Check the authenticity and the right to show those brands before any public launch.

Note: the "Boîte simple Hommes" thumbnail (`public/img/categorie-boite-simple-hommes.webp`) is the steel watch on marble photo supplied on 30 Oct, cropped to 4:5.
