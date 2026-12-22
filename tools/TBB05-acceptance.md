# TBB-05 — release acceptance checklist
Status: candidate only. Complete each verification with evidence before requesting approval.
Do not publish, use real accounts, pay, change permissions, or send live notices.

## A. Local preview (no backend)
- [ ] Start `node tools/tbb05-preview.mjs` on loopback with a fresh browser profile.
- [ ] Test widths 320, 390, 768 and 1440 px, desktop and touch. Verify no horizontal page overflow, compact navigation, filters and accessible focus.
- [ ] EN/ES toggle, persistence, category, brand, part number, delivery, price zero, sorting and clear filters.
- [ ] Check sold examples have no purchase path; a local entry is labelled unverified and toasts say saved locally, not published.
- [ ] Use a synthetic local listing and photo; inspect detail, update and delete. No real names, addresses, passwords, phone numbers or payment data.
- [ ] Check FAQ/contact/terms/privacy/returns pages and links; do not amend contractual policy without review.
- [ ] Check browser network requests remain local; external links, analytics, Supabase, notification delivery and checkout must not connect. Service worker intentionally unavailable in this preview.

## B. Disposable Supabase environment (requires authorization and isolation)
- [ ] Establish an independent, cost-approved sandbox; use only synthetic test users A/B and an administrator. Never import production data.
- [ ] Apply baseline and staged scripts following supabase/staged/README.md; verify schema and RLS/grants with tests/tbb02-catalog.test.sql. Keep old client compatibility and rollback plan under review.
- [ ] Public client sees sanitized catalogs; anonymous/raw table read denied; B cannot query A's private profile/rows/conversations; no client can create restricted fields.
- [ ] Register/login test buyer and seller; profile fields, opt-in listing contact, validation and US default.
- [ ] Create/edit/delete test listing, upload a synthetic image, verify public sanitization and visibility, network error handling and realtime updates.
- [ ] Make an inquiry; switch from test A to B while inbox/queued write is pending. Old private UI and responses must never appear under B, no old body written to B.
- [ ] Test logout, shared device, refresh, modal close, account changes and repeat A→B→A, no invalid notification association.
- [ ] Test message creation, reads and rate limits; use a stub delivery provider, no real SMS/email/push or payment.
- [ ] Inspect notifications and PWA on real supported devices in a separately isolated preview; install/caching/offline and update from previous version.

## C. Director's release gate
- [ ] Verify no production writes or paid subscriptions in laboratory.
- [ ] Confirm all required browser and actual database checks, identify remaining issues and plan coordinated rollout.
- [ ] Back up database and repository for verified recovery; release only after explicit approval.
