# Nuxt Bug Reproduction: `routeRules` payload 404 with single dynamic segment

`routeRules` with pattern `/:param/static` causes 404 for `_payload.json` on client-side navigation, but `/:param1/:param2/static` works fine.

## Setup

```bash
npm install
npm run dev
```

## Steps to reproduce

1. Open http://localhost:3000
2. Click "BTC About" (`/:coin/about` rule) — observe console warnings about `_payload.json` not found
3. Go back, click "EN / BTC About" (`/:locale/:coin/about` rule) — works fine, no warnings
