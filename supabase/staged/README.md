# TBB-02 — Development candidate, not a production migration

**Never run these scripts or deploy the candidate Edge Function against the production project.** They are intentionally outside the automatic migrations directory. First provision an independently authorized, disposable Supabase sandbox with synthetic data and apply the baseline SQL files in the documented order.

## Proposed test sequence
1. Apply `tbb02_catalog.sql`: create a read-only sanitized catalog mirror, leaving the original grants and records unchanged.
2. Apply `tbb02_notify.sql`: database rate gate and subscription checks. Deploy the candidate `notify` function **in the sandbox only** (all code is still in one TypeScript file). Test real browser push vendors in that sandbox; no external notifications in the automated mocks.
3. Configure the test build to use that sandbox's public key and URL. The candidate client defaults to refusing Supabase connections on non-production hosts; intentionally allow a dedicated sandbox hostname in the isolated test build only. Do not place any elevated credentials in the browser.
4. Verify the new client reads `seller_catalog` for the public feed and loads its own seller record; check admin moderation, private messages, sign-in/out, publishing, editing, deleting, rentals/businesses, search, and realtime updates with test accounts.
5. Apply `tbb02_activate.sql` **in the sandbox** to restrict raw seller reads and column-level message writes. It will break old clients that rely on broad direct seller reads; a coordinated frontend rollout and cache/realtime checks are required before any production consideration.
6. Run `tests/tbb02-catalog.test.sql` in the disposable sandbox and verify the RLS policies and role grants. The projection intentionally removes unknown/nested fields, account phone, plan and agreement metadata; a listing phone requires explicit opt-in. Legacy business ads have a contact field intended to be public. Audit and review all intentionally public fields/free text before a production rollout.
7. Run `node --test tests/tbb02-security.test.mjs` with Node 24 or newer; no dependencies or network. This tests the notification handler and isolated catalog loading logic with mocks, not a PostgreSQL server.

## Acceptance conditions and limitations
This candidate has automated mock tests; it does not certify PostgreSQL or Deno runtime compatibility. No database credentials are included, no SQL has been applied, no user data has been used, no external service is paid for. Validate installed RLS/grants (including any divergent policies), provider allowlist against actual iOS/Android/Firefox/Edge devices, and permissions before approving a rollout. Existing push subscriptions tied to another account must be disabled/re-enabled on that device, not reassigned silently. Legacy unsupported push endpoints are retained but skipped in delivery. Test notifications are limited to one request per user per minute; delivery retries and durable email deduplication are follow-up work. Catalogue pagination and listing write concurrency are also subsequent work. Existing business logic permits public free text; advise sellers not to include sensitive information.

No production deployment or permissions changes are authorized. Preserve original Git reference and original database backup; arrange coordinated rollback and user-facing maintenance plan before applying restrictions. Do not use an automatic rollback that re-exposes private rows.

## TBB-12 extension (disposable sandbox only)
After step 5, apply `tbb12_message_rate.sql` in the isolated candidate. Native
PostgreSQL executes it before the catalog, permissions and sliding-window
checks, then verifies two actual concurrent authenticated sessions across
different conversations. The migration acquires a write-blocking table lock
while seeding at most 20 recent timestamps per sender; real rollout must
measure lock duration on a synthetic representative dataset and coordinate
migration/rollback. The ledger never stores message bodies, and client
privileges are unchanged. Do not re-run baseline `messages.sql` after this
migration: it would restore the original count-based trigger. No production
rollback is automatic; preserve the secure permissions and validate an
explicit rollback strategy in a disposable environment.

## TBB-18 — photo retirement (staged, prohibited in production until accepted)

The proposed migration is additive and does not delete any Storage rows or
bytes. It tracks exact generated JPEG keys, preserves pre-existing legacy
references, guards new references by the authenticated listing owner's stored
object ownership, and retires a key only after the final catalog reference is
removed. Per-key transaction locks coordinate reference writes and explicit
unattached-upload retirement under READ COMMITTED. Restrictive Storage RLS
prevents deleting active/unclaimed keys, modifying photos in place or
re-uploading retired names. Use the Storage API (never SQL DELETE for bytes).
A private durable queue and permanent non-reusable key record are invisible
to clients except for the authenticated owner's bounded pending-key RPC.
 
The earlier TBB-13/16 recovery tests run *before* this migration, to preserve
the earlier synthetic lost-image experiment; TBB-18 separately tests that
intentional deletion of an active object is denied. Production recovery of a
truly lost object or accidental retirement needs a separately authorized
procedure, not a client bypass. No existing real photos or legacy records are
changed by these laboratory tests. Unknown legacy owners, account deletion,
admin moderation where the owner does not return, old clients and public
CDN retention need operational review; do not claim instant external CDN
purge or complete deletion of every existing orphan. Test data is synthetic.
TBB-19 wires the extension into the development page and worker; the actual browser acceptance runs after migration and API checks. No automatic production migrations, no remote project links, and no service
role in the browser. Validate both SQL and actual service API suites first.
