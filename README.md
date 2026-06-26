# Meldise Jewelry

Mock storefront and admin panel for **Meldies Designer Jewellery** — a luxury jewelry demo built from the Google Stitch design handoff.

## Features

### Storefront
- Home, collections, product detail, cart, checkout, and account pages
- Working cart (add, remove, quantity, localStorage persistence)
- Collection filters, sort, and pagination
- Search modal, wishlist, and mock login

### Admin
- Dashboard with performance metrics
- Product inventory with collection, material, status filters and search
- Store management with order status updates
- Add product wizard (details → variants → publish)
- Bulk upload multi-step flow

## Tech stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- React Router

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Routes

| Area | Path |
|------|------|
| Store home | `/` |
| Collections | `/collections` |
| Cart | `/cart` |
| Admin dashboard | `/admin` |
| Admin inventory | `/admin/products` |

## Note

This is a **frontend demo** with mock data — no backend or payment integration.
