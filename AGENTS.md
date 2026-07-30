# AGENTS.md

## Scope

This public repository contains only Universal Link association data and
fallback pages for tenkarars iOS apps.

- Never add app source code, signing material, API keys, user data, coordinates,
  analytics, or server-side storage.
- Public URLs must not contain latitude, longitude, zoom, or handoff tokens.
- `apple-app-site-association` must return HTTP 200 directly with
  `Content-Type: application/json` and no redirect.
- Keep each app path assigned only to its own application identifier.

## Git workflow

Use one `codex/*` branch and one pull request per task. Do not edit `main`
directly after repository initialization.
