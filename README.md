# Hearthside — Catalog & Discovery (Vue 3)

Vue 3 + Vite + Vue Router implementation of the 5 catalog/discovery pages from the
reference design, using the provided product photography and app logo.

## Pages

| Route              | Page                          |
|---------------------|-------------------------------|
| `/`                  | Homepage / Landing            |
| `/categories`        | Categories                    |
| `/shop`               | Shop / Product Listing (filters, sort, pagination) |
| `/search`             | Search & Filters              |
| `/product/:id`         | Product Detail                |

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

Build for production:

```bash
npm run build
```

## Project structure

```
src/
  assets/images/     product photos + logo (copied from the provided files)
  components/        AppHeader, AppFooter, ProductCard, StarRating
  data/products.js   mock catalog data (categories + products) — swap for a real API later
  router/index.js    the 5 routes above
  views/              HomeView, CategoriesView, ShopView, SearchView, ProductDetailView
  style.css           design tokens (colors, type, spacing) matching the reference mockup
```

## Notes

- The brand name "**Hearthside**" and copy are placeholders — the logo is real (yours),
  the name is a stand-in you can change in two places: `index.html` `<title>` and the
  `brand-name` text in `AppHeader.vue` / `AppFooter.vue`.
- Product data (`src/data/products.js`) is mocked using the images you sent. Swap the
  array for a fetch/axios call to your real backend when it's ready — the components
  already expect that same shape (`id, name, category, price, rating, reviews, image, gallery, ...`).
- "Add to Cart" / "Buy Now" / wishlist buttons are wired for interaction but don't yet
  connect to a cart store — happy to wire up Pinia for real cart state next.
