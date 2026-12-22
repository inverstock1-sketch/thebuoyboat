# The BuoyBoat — development candidate

Bilingual marine marketplace. Current rollout switches: `USA_ONLY=true`, `SHOP_ONLY=true`.
South Florida marine parts store is the active experience. Boats, rentals, business
listings, plans and other existing code remain reserved, not removed.

**Do not deploy this branch, merge into main, connect a production database, apply
SQL migrations, or enable paid services without the project director's explicit approval.**

## Local preview — no external services

Requires Node.js 24 or newer. From the repository directory:

```sh
node tools/tbb05-preview.mjs
```

Open the printed URL (`http://127.0.0.1:4173` by default). The server binds only to
loopback. It serves public assets and pages, removes external script/font tags,
blocks network connections with Content Security Policy, and marks pages as
laboratory previews. External link clicks are intercepted; no live authentication,
payment, analytics or notifications are used. Listing tests are local to this
browser origin and never publish online. Use synthetic information only and a
fresh browser profile; stop with Ctrl+C. To choose a different port, append it to
the command. Do not expose or tunnel the preview server.

This is a **local demonstration**, not a real Supabase test. For a normal browser
preview the user may inspect the store, languages, filters, search, item details,
and locally saved synthetic listings. Account and message integration requires an
independent authorized disposable database; it is not available in this preview.

## Repeatable automated tests

```sh
node --test tests/*.test.mjs
```

No dependencies, external API requests, or credentials required. Tests exercise
notification request controls, catalog visibility, resource caching, storefront
filters, session isolation and loopback preview. See the [acceptance checklist](tools/TBB05-acceptance.md).
Browser-level verification is separate and must not be marked complete based on
unit tests.

## Supabase integration

Historical baseline SQL remains in `supabase/`; it is not a production migration recipe.
The current candidate requires the staged sanitized catalog and notification controls
described in [supabase/staged/README.md](supabase/staged/README.md). Use solely an
independently authorized disposable environment with synthetic users, then run the
transaction-rollback SQL checks. No service-role key or private credential belongs in
frontend files. Keep billing/notifications external delivery disabled in the sandbox.
Before any release, coordinate the catalog migration and legacy-client access
restrictions, verify RLS/grants, test real browsers, and obtain director approval.

## Project structure

- `index.html`: marketplace shell, original logo and accessible markup.
- `assets/tbb-*.js/css`: fingerprinted active and prior bundles.
- `assets/tbb-demo/`: original example photos.
- `sw.js`, `manifest.webmanifest`, `icons/`: installable app resources.
- `about/`, `contact/`, `privacy/`, `terms/`, `returns/`, `guides/`: information pages.
- `tests/`: regressions and staged disposable-database checks.
- `tools/`: local preview and acceptance checklist.

Do not alter production keys, permissions, domain settings, payment configuration,
legal text, logo, or previously reserved features without approval.
