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

## TBB-11 security and mobile acceptance checkpoint
The service worker now limits its cache to anonymous public shell resources,
known public pages and fingerprinted static assets. Query-string requests,
unknown routes, and requests bearing an Authorization header bypass interception;
private/no-store/no-cache responses, redirects and responses varying by
Authorization/Cookie are not put in Cache Storage. An install may have reduced
offline coverage if the host discourages caching. Cache v13 removes earlier
BuoyBoat caches when activated, not unrelated caches. This is a frontend
precaution; it is not a test of production server authorization, browser HTTP
cache, or production data. Recovery and chat links retain normal network
handling. Mobile search, language, filters, publishing and detail controls
have larger touch targets; form fields are readable and dialogs respect dynamic
viewport height. Physical phone and service worker lifecycle verification remain
required (the isolated HTTP preview intentionally disables service workers).

### Single-command acceptance (local, already installed Node 24 and Git)
From a fresh isolated checkout of the **exact** candidate commit, run:
```sh
node tools/tbb11-acceptance.mjs --commit FULL_EXPECTED_COMMIT_SHA
```
Use a clean checkout with autocrlf disabled so the byte fingerprints remain
intact. The runner verifies the commit and clean source before and after,
runs 81 Node tests, Chrome and Edge separately (14 checks and 10 PNGs per
browser), then 33 named SQL assertions against a disposable local cluster
if PostgreSQL is already installed. Missing runtimes return BLOCKED. No
download, real account, subscription, remote database, or deployment.
Optional `--out <absolute-new-directory>` writes evidence outside source; otherwise
a fresh temporary evidence folder is printed. Preserve acceptance.json,
Resumen.md, node-tests.txt and the browser/SQL evidence subdirectories.
Exit 0=all laboratory checks PASS; 1=FAIL/incomplete evidence; 2=BLOCKED.
A lab PASS is not production approval: verify physical iOS Safari and Android
Chrome, real disposable Supabase services, auth and messaging, concurrent
access, PWA lifecycle, backup and rollback before any release.
No payments, legacy feature activation or production data changes in this step.

## TBB-12 — private, serialized message rate limit
The staged SQL `supabase/staged/tbb12_message_rate.sql` replaces the original
count-based anti-spam check with a rolling per-account timestamp ledger
(up to 20 events within the previous 60 seconds). The row-level conflict
update serializes concurrent sends even across different conversations.
The existing client error, inbox summary and participant-only policies are
preserved. Clients cannot access the ledger. Existing recent messages
seed the ledger; deleting an account cascades to its ledger. This is
a **candidate** migration, not executed against a real database.

The native laboratory includes the original 26 assertions, four new boundary
and privilege assertions, and three observed concurrent-transaction checks.
The test opens two authenticated psql sessions with the same synthetic sender
and different conversations, pre-seeds 19 messages, holds the first uncommitted
write, observes the second actually blocked on the first transaction, then
requires exactly one commit, one rate_limited error, correct persisted inbox
and cleanup. It never claims a concurrency PASS without an observed lock.
The one-command TBB-11 runner now reports TBB-12 with 81 Node tests and 33
SQL assertions; browser counts are unchanged.

This does not limit registration, storage abuse, notifications or distributed
multi-account spam. A real disposable Supabase environment must still verify
DDL compatibility, RLS, concurrent behavior, workload impact, and rollback.
Do not apply the staged SQL on production based on static or Node results.

### Hosted development-only laboratory
GitHub Actions runs the same acceptance code on standard public-repository
Windows 2025 and Ubuntu 24.04 runners. Windows runs `--suite desktop` (Node
and both browsers); Linux runs `--suite postgres` as an unprivileged account.
Both jobs are required for a full laboratory pass for the same commit.
A single-suite PASS is scoped to its suite, not the entire lab. Windows
administrator refusal is not bypassed; the distributed suite never starts
the installed PostgreSQL service. No artifact uploads/storage, paid runner,
scheduled job, deployment, Supabase connection or persistent checkout token.

## TBB-13 — actual local Supabase integration
A third development-only standard hosted CI job downloads the pinned,
SHA256-verified Supabase CLI 2.75.0 into runner scratch, initializes a
new project with synthetic users, applies only the eight reviewed SQL
files, starts actual Auth, PostgREST, Storage, Realtime and Edge Runtime
containers, then performs sixteen real HTTP/WebSocket checks. No remote
project linking, production host, service-role key in the test client,
external notification recipient, payment, personal device or persisted
artifact. The stack and its volumes are stopped with no backup at exit.
No local computer installation. Hosted downloads are official open-source
laboratory components. This requires free standard runner resources and
public repository; no paid runner. The existing 86 Node checks, 28 Chromium
checks and 33 native SQL assertions remain required. A blocked container
startup or failed API test is not accepted. The isolated local stack does
not represent production configuration, real mobile devices or real
notification delivery.

Actual TBB-13 run found authenticated owners could not remove their photos
despite the original DELETE policy. The staged photo-owner SELECT policy
provides the required same-bucket owner-scoped metadata access. The browser
still uses public image retrieval, not public object listing. Outsider
metadata/listing and deletion are explicitly tested. Objects without an
owner are not made deletable by clients; review those separately in any
future authorized migration.

### TBB-14 — Dedicated progressive web application checks
The desktop CI also uses separate temporary Chromium profiles and an isolated
loopback origin to exercise the actual service worker: installation, public
assets, cache privacy, public pages offline, offline resource response types and
non-public requests that must fail closed. The normal TBB-05 preview remains
non-cacheable and does not permit a service worker. These checks use no live
accounts, payment processing, public deployment, or actual mobile devices.

### TBB-15 — migration/recovery and independent WebKit laboratory
The existing disposable PostgreSQL cluster now rehearses the migration of
populated synthetic legacy records. A real custom-format pg_dump is restored
into a separate database; explicit migration order, failure without the
prerequisite, twelve-table fingerprints, public projection, legacy access
revocation, and recovery into a separate offline database are verified. A
recovered legacy database must NOT be exposed publicly: its old permissions
are intentionally reproduced only in isolation. The test does not cover
actual Supabase Auth/Storage object backups or real migration volume.

The standard public GitHub Actions runner temporarily installs fixed
Playwright Core 1.58.2 and the corresponding WebKit engine; no application
dependency changes. WebKit covers mobile emulated sizes, language, listing
workflow and PWA privacy/offline operation. It is not an Apple device or
branded Safari acceptance. No external accounts, payments, production
credentials, remote database, or deployment are used.

### TBB-16 — separate synthetic Storage image recovery
The isolated Supabase acceptance also exports the bytes of a newly created
synthetic seller JPEG and a checksum manifest into the runner's private
temporary directory. It verifies the manifest, rejects corruption and key
substitution, removes only that synthetic photo, restores it at the same
key as the owner, confirms the public catalog reference and matching bytes,
tests owner/outsider permissions, and cleans up the backup and fixture.
This is an actual local Storage service exercise, not an export of the
production bucket or a full disaster-recovery certification.

### TBB-17 / TBB-18 — integrated browser and photo retirement

The TBB-17 browser laboratory uses a temporary loopback-only transformed
copy of the active frontend, a pinned public Supabase JS SDK, anonymous
project key and synthetic registration/profile/listing/chat sessions. It
cannot use the production backend. The first run passed ten end-to-end
checks; listing edit timed out and is under detailed diagnosis. TBB-17b's
service run was blocked by an upstream Docker image data limit, not proof of
a frontend failure. No paid service is needed or authorized.

TBB-18 adds a staged database retirement ledger, serialization of key
references, owner-only bounded pending-key retrieval and restrictive Storage
policies. TBB-19 connects the standalone fingerprinted client extension to the development HTML and public shell cache. It drains server-confirmed pending keys only, following saves and on sign-in. Production activation is prohibited until all acceptance checks pass. Storage bytes are removed through the actual
Storage API, never by SQL metadata deletion. An active shared image must stay
available and an intentionally retired key must not be reused. A failed
cleanup remains pending; ownerless legacy keys and owners who never return
require separately authorized operational review. The native test set adds 15
synthetic assertions and the real API set adds 10 checks, including a race.
TBB-19 requires the integrated browser to verify that the retained photo loads after an edit and its old public URL returns HTTP 400 or 404 after listing deletion. The integrated browser now runs after the staged migration and actual Storage API checks. The existing TBB-16 recovery rehearsal runs before
the staged retirement migration; it is not a bypass for the new policy.

No production deployment. The current candidate requires complete actual API
and browser validation, physical iOS/Android tests, and an authorized staging
and rollout plan. Existing public CDN cache behavior and legacy ownership
must be investigated before claiming a complete production photo erasure.


### TBB-20 — bounded retirement and failed publication

The proposed development extension drains up to four owner-only batches
(50 keys each) per pass, rechecks the ledger after each Storage call, and
coalesces simultaneous cleanup requests. New upload tracking is scoped to
one authenticated listing operation: when an unsuccessful listing save
returns, only the exact new keys observed by that operation are sent to the
existing owner-only unattached-photo RPC. Existing listing references and
other accounts remain protected by the server locks and ownership checks.
Unknown upload outcomes, closed tabs, account changes, and owners who never
return are not claimed as automatically cleaned. No arbitrary bucket scans.

The 15-step integrated browser suite adds one synthetic rejected catalog
write while using real local Storage upload, public read and retirement.
The rejected write is the only injected response. Before/after HTTP status
and the lack of a published listing are mandatory. Neither this test nor
the client module runs against production in the development laboratory.
