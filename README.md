# tenkarars App Links

Universal Link routing and App Store fallback pages for:

- オフライン登山地図

The site deliberately keeps coordinates out of public URLs.

## Production

- Base URL: `https://tenkarars-app-links.tenkarars.workers.dev`
- AASA: `/.well-known/apple-app-site-association`
- Offline map fallback: `/open/offline-map`

The AASA and fallback routes run through the Worker before static asset
routing. Preview URLs are disabled.

## Routes

- `/.well-known/apple-app-site-association`
- `/open/offline-map`

## Local verification

```sh
pnpm install
pnpm test
```
