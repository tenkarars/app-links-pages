# tenkarars App Links

Universal Link routing and App Store fallback pages for:

- AMAGUMO 雨量プレビュー
- オフライン登山地図

The site deliberately keeps coordinates out of public URLs. Apps exchange a
short-lived map viewport through an on-device App Group container.

## Production

- Base URL: `https://tenkarars-app-links.tenkarars.workers.dev`
- AASA: `/.well-known/apple-app-site-association`
- AMAGUMO 雨量プレビュー fallback: `/open/amagumo`
- Offline map fallback: `/open/offline-map`

The AASA and fallback routes run through the Worker before static asset
routing. Preview URLs are disabled.

## Routes

- `/.well-known/apple-app-site-association`
- `/open/amagumo`
- `/open/offline-map`

## Local verification

```sh
pnpm install
pnpm test
```

The AMAGUMO 雨量プレビュー fallback remains a pre-release notice until its
App Store record is public. Update that page in a separate reviewed change after
an App Store ID is available.
