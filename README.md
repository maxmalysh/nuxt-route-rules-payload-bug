# Nuxt Bug Reproduction: `routeRules` payload 404 with single dynamic segment

`routeRules` with pattern `/:slug/about` causes 404 for `_payload.json` on client-side navigation, but `/:locale/:slug/about` works fine.

## Setup

```bash
npm install
npm run dev
```

## Steps to reproduce

1. Open http://localhost:3000
2. Click "Travel — About" (`/:slug/about` rule) — observe console warnings about `_payload.json` not found
3. Go back, click "EN / Travel — About" (`/:locale/:slug/about` rule) — works fine, no warnings
