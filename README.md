# tenkarars App Links

Universal Link routing and App Store fallback pages for:

- AMAGUMO
- オフライン登山地図

The site deliberately keeps coordinates out of public URLs. Apps exchange a
short-lived map viewport through an on-device App Group container.

## Routes

- `/.well-known/apple-app-site-association`
- `/open/amagumo`
- `/open/offline-map`

## Local verification

```sh
pnpm install
pnpm test
```

The AMAGUMO fallback remains a pre-release notice until its App Store record is
public. Update that page in a separate reviewed change after an App Store ID is
available.
