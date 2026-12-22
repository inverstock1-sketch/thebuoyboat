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

## TBB-07 browser acceptance (existing local Chrome/Edge)

Use Node 24+ and an already installed Chrome or Edge; do not install anything
or start a subscription for this test. Run in a disposable checkout:

```sh
node --test tests/*.test.mjs
node tools/tbb06-browser.mjs --screenshots
```

TBB-07 adds a bilingual search guidance fit check at 320 and 390 px; the TBB-06 browser tool name is retained for continuity. Preserve previous evidence in a separate directory. The automated test starts the isolated loopback preview and a temporary headless
browser profile (not your normal session), blocks external page requests,
creates a synthetic fixture, and cleans up its temporary resources. It produces
`tbb06-evidence/tbb06-browser-evidence.json` and optional PNG screenshots.
Exit 0 = PASS; 1 = FAIL; 2 = BLOCKED (e.g. browser unavailable). You can set
`TBB_BROWSER_PATH` to an absolute installed Chrome/Edge executable path and
`TBB_EVIDENCE_DIR` to a separate local evidence directory. Keep the evidence
out of source control. Do not download a browser if detection fails.
A PASS covers only the tested isolated Chromium preview, not physical phones,
the production website, actual accounts, payments, PWA or database integration.
See [TBB-05 acceptance](tools/TBB05-acceptance.md) for remaining release gates.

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

## TBB-08 native PostgreSQL laboratory (no Supabase connection)

Run `node tools/tbb08-postgres.mjs` using an already installed PostgreSQL
distribution (all of postgres, initdb, pg_ctl, psql) and Node 24. Optionally set
`TBB_PG_BIN` to the absolute local installation's bin directory. No downloads,
Docker, Supabase project, remote DB address, credentials, or billing are needed.
The runner creates a random-password temporary PostgreSQL cluster listening
only at 127.0.0.1 on an ephemeral port. It confirms the exact new data directory
and generated username before applying any scripts, strips inherited database
environment configuration, and shuts down/removes only its own resources.
Evidence: `tbb08-evidence/tbb08-postgres-evidence.json`. Exit 0 = PASS, 1 = FAIL,
2 = BLOCKED; BLOCKED means no complete installed runtime or startup failure.
Preserve evidence outside source control. Never manually use these fixtures
against an existing PostgreSQL or Supabase database.

The SQL fixture mimics only the minimal auth identity, storage metadata and
publication objects required to run the original and staged SQL. It uses
synthetic accounts and transaction rollback. The runner checks 26 named
assertions for role-based catalog, private profiles, cross-user modifications,
conversations, message rate limits, endpoint ownership, and the notification
claim. This is not an actual Supabase Auth, PostgREST, Storage, Realtime,
Deno Edge Function or HTTP test. Concurrent spam rate limits, production
grants, live external services, device-level acceptance and rollout/rollback
remain unverified; all require separate authorization. Continue to preserve
the original staging and release instructions.

## TBB-09 buyer search
The existing store search normalizes accents, capitalization and separators
in public product titles, brands, part numbers, locations and displayed
specifications. It accepts separate terms in any order; compact reference
matching is scoped to the actual part-number field. Filtering/sorting rules and
sold-example labels stay unchanged. Search still runs on the loaded catalog;
it does not certify manufacturer's compatibility, guarantee inventory or
replace server-side pagination. The existing browser harness exercises this
behavior using a synthetic product.

## TBB-10 product card clarity
Available listing cards show manufacturer brand and model/part reference when
present, plus the existing catalog delivery mode (legacy entries may default
to pickup; confirmation from the seller is still needed). Identity is escaped as text, not
duplicated in technical summaries, and wraps on narrow cards. Sold examples
remain non-interactive examples. This does not verify inventory, shipping
cost, OEM compatibility, or payment eligibility. The browser harness checks
the synthetic card and its Spanish reference on a 390 px viewport.
