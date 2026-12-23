# AJDA Coffee & Bakery — HonoJS & DaisyUI Demo

Bilingual (English / Arabic RTL), light-and-dark themed storefront and WhatsApp/Talabat order builder for **AJDA Coffee & Bakery** (Petra Street, Irbid).

## Local Development (HonoJS + Vite)

```bash
npm install
npm run dev
```

Starts the HonoJS server (`server.ts`) on port `3000` with Vite middleware and live API routes:

- `GET /api/health`
- `GET /api/store`
- `GET /api/menu` (supports `?cat=coffee|bakery|breakfast|roastery`)
- `POST /api/orders/preview`

## Production Full-Stack Run

```bash
npm run build
NODE_ENV=production npm start
```

## GitHub Pages Client Demo Deployment

This app uses a relative asset base path (`./`) and automatically falls back to its bundled catalog when served statically without a live HonoJS backend.

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs `npm run build:gh-pages`, adds `.nojekyll`, and publishes `./dist` to your live demo URL.
