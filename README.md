# FlipShop — React Ecommerce Assignment

Production-ready React CRA ecommerce assignment that emulates a premium storefront UI inspired by Amazon / Flipkart / Myntra.

Key features
- React CRA (JavaScript only)
- React Router DOM for routes
- React Context API + MobX for cart state and persistence
- Framer Motion animations
- Inline styling only (no external CSS frameworks)
- Cypress E2E test scaffolding

Project structure
```
src/
  components/
  context/
  pages/
  routes/
  services/
  store/
  assets/
  utils/
```

Getting started

1. Install dependencies

```bash
npm install
```

2. Run development server

```bash
npm start
```

3. Run tests

Unit tests
```bash
npm test -- --watchAll=false
```

Cypress (open)
```bash
npm run cypress:open
```

Cypress (headless)
```bash
npm run cypress:run
```

Build for production

```bash
npm run build
```

Assumptions and notes
- Uses inline styles and functional components exclusively.
- Products and categories are fetched from `https://api.escuelajs.co/api/v1`.
- Filtering is done via API calls (multiple category IDs supported).
- Cart persists to `localStorage` under the key `ecommerce_cart`.

Development checklist
- Homepage with hero, filters, product grid — implemented
- Product details page with gallery and actions — implemented
- Cart sidebar with add/remove and persistence — implemented
- Loading/empty states and animations — implemented
- Cypress tests scaffolded — see `cypress/e2e/home.spec.js`

If you want, I can:
- Add more Cypress tests for category filtering and cart persistence.
- Improve mobile UX transitions or provide screenshots.
# React Ecommerce Assignment

This React Create App project is a production-style ecommerce storefront that fetches products and categories from the EscuelaJS API.

## Features

- React Router DOM navigation with a product details route at `/product/:id/details`
- Live category filtering using API calls only (multi-select)
- Search, responsive product grid, and a premium hero banner
- Product card with rating, discount, badges, free delivery label, and add-to-cart
- Product details page with image gallery, specs, reviews, and similar items
- Cart state managed with MobX and provided via React Context API
- Duplicate cart items blocked and quantity controls in cart
- Cart persisted in `localStorage` with subtotal, delivery, savings, and total
- Responsive UI using inline styles only (mobile-first behavior)
- Animations and transitions with Framer Motion
- Accessibility improvements: aria labels, keyboard navigation support, focus states
- Cypress E2E tests for home page, filtering, cart persistence, navigation, and mobile checks

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Open Cypress for end-to-end testing:

```bash
npm run cypress:open
```

4. Run Cypress headless tests:

```bash
npm run cypress:run
```

## Scripts

- `npm start` — start the CRA development server
- `npm test` — run the React test suite
- `npm run cypress:open` — open Cypress test runner
- `npm run cypress:run` — run Cypress specs headlessly
- `npm run build` — create a production build

## Architecture & Notes

- Product and category APIs are available at `https://api.escuelajs.co/api/v1`.
- The app uses inline styling exclusively for visual presentation.
- Category filtering is handled through API requests, not local filtering.
- Cart quantities are supported via the sidebar; duplicate adds increase quantity prevention is implemented at add time.

## Testing

- Run unit tests:

```bash
npm test -- --watchAll=false
```

- Open Cypress GUI:

```bash
npm run cypress:open
```

- Run Cypress headless:

```bash
npm run cypress:run
```

## Deployment

Create a production build with:

```bash
npm run build
```

Then serve the `build/` directory using any static file server (e.g. `serve -s build`).

## Screenshots

Add screenshots of desktop and mobile views here — the app is designed for 320px mobile through desktop screens.

## Folder structure

- `src/routes` — React Router route definitions
- `src/pages` — page views for home and product details
- `src/components` — reusable elements like Navbar, ProductCard, CartSidebar, CategoryFilter, Footer
- `src/context` — React Context provider for cart state
- `src/store` — MobX cart store
- `src/services` — API helpers for products and categories
- `cypress/e2e` — end-to-end tests

## Notes

- No external CSS files are used by the app UI
- The cart is persisted automatically via `localStorage`
- The details page is linkable using the required route structure
