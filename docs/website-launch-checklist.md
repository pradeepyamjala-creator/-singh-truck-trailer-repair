# Website Launch and Growth — Singh Truck & Trailer Repair

Audit baseline: 2026-12-28 (Central time). Production: https://www.singhtruckrepairs.com/. Verified published main commit: `c40d9bc68abe826711c55df9b64412230be0b234`. Existing site, not a rebuild. Mobile-only service within 30 miles of Parker, TX; published phone/text 469-929-4007. Scope: five heavy-duty roadside services, fleet and contact inquiries, admin, local search and tracking. Target KPI: qualified inquiries that become completed jobs. No paid acquisition authorized.

Status: Verified = observed evidence; Configured = setup or partial evidence, not acceptance; Pending = work/test outstanding; Blocked = needs permission/dependency; N/A = not applicable. All rows checked 2026-12-28; owner shorthand Eng = maintainer; Biz = business owner. Due dates are next release or next review, not promises. No customer data is recorded here.

| ID | Status | Evidence and next action | Owner / due |
|---|---|---|---|
| 00.1 | Verified | Existing live commercial roadside service; Parker radius and customer flows confirmed from brief and site. | Biz / recheck upon changes |
| 00.2 | Verified | GitHub, Netlify, Supabase and Google Analytics accessed; registrar configuration supplied by owner. | Eng / next review |
| 00.3 | Verified | Production ready; source and database audited; official change review performed. | Eng / weekly |
| 01.1 | Verified | Twelve routes and five distinct service images observed; existing brand retained, gallery imagery illustrative. | Biz / ongoing |
| 01.2 | Verified | Call/text/email, roadside request, fleet inquiry, contact and change journeys identified; qualified lead vs actual job distinguished. | Eng / next review |
| 02.1 | Configured | GitHub main and Netlify published build verified; audit branch prepared; preview QA outstanding. | Eng / before merge |
| 02.2 | Configured | Four public tables with RLS enabled. Previous successful deploy available. Backup/restore verification and preview database isolation pending. | Eng / before next major release |
| 03.1 | Configured | Public pages render; responsive layout and assets present; independent mobile/keyboard matrix incomplete. | Eng / before merge |
| 03.2 | Configured | tel, sms, mailto links and forms present. Native phone behavior and all form paths need tests. | Eng + Biz / before acceptance |
| 04.1 | Configured | Staff claim and RLS policies reviewed; anonymous restriction and role-negative runtime tests pending. | Eng / before acceptance |
| 04.2 | Blocked | General inquiry email receipt previously confirmed by owner; durable save + inbox tests for roadside, fleet, contact and changes need authorized labeled QA. | Biz + Eng / next test |
| 04.3 | Pending | Netlify Forms enabled; honeypot present; accepted POST not inbox guarantee. Add durable retry/alert, duplicate-submit protection and public-write abuse controls; test failure modes. | Eng / next security release |
| 05.1 | Configured | Core canonical and titles observed; corrected legal and about title/canonical and fifth schema service in audit branch. Validate robots, sitemap and schema and preview output. | Eng / before merge |
| 05.2 | Pending | Mobile Lighthouse/PageSpeed, accessibility and keyboard checks; no measured score claimed. | Eng / before acceptance |
| 05.3 | Configured | Allowlisted events and paths; host guard added on audit branch; no form PII in intended payload; verify navigation and preview isolation. | Eng / before merge |
| 06.1 | Pending | Audit branch build, preview, lint/typecheck/runtime tests pending; old next lint script incompatible with Next 16. | Eng / before merge |
| 06.2 | Pending | Owner review/approval and prior Netlify deploy rollback reference; do not merge until preview passes. | Biz + Eng / before merge |
| 07.1 | Verified | Existing production deploy ready and twelve routes rendered Dec 28. Reverify once audit branch merges. | Eng / after merge |
| 07.2 | Configured | HTTPS on live www confirmed, certificate and DNS configuration reported by owner. Check apex/HTTP/old-host redirects, TLS scope and email DNS. | Eng / next review |
| 08.1 | Verified | Correct verification token and GA Search Console property link observed. | Eng / next review |
| 08.2 | Configured | Owner supplied successful sitemap and six successful live URL inspections; actual indexing and current sitemap dashboard still need review. | Eng / week 1 |
| 09.1 | Configured | GTM and GA4 installed; previous Tag Manager setup confirmed. Repeat production vs preview checks. | Eng / before merge |
| 09.2 | Verified | Earlier realtime page-view/text-click test evidence; no guarantee of current conversion reception. | Eng / after merge |
| 09.3 | Configured | GA marked contact, fleet and roadside key events; no stream data detected for them. Verify request_change status and all actual success events. | Eng / next test |
| 09.4 | Verified | Correct Search Console URL-prefix linked to correct GA stream Dec 28. | Eng / next review |
| 10.1 | Configured | Linked service-area profile with no storefront address; review verification/eligibility directly in profile. | Biz + Eng / next review |
| 10.2 | Pending | Confirm primary category, service areas, hours, website, phone and real business photos in profile. | Biz + Eng / week 1 |
| 10.3 | Pending | Generate and scan-test official review link/QR; request honest reviews only after real service. | Biz / week 1 |
| 10.4 | Verified | Business Profile link to correct GA property observed Dec 28. | Eng / next review |
| 10.5 | Pending | Check listing consistency, authentic photos, useful local content. No doorway pages. | Biz + Eng / monthly |
| 11.1 | Pending | Final acceptance awaits preview, role tests, lead email tests and performance checks. | Eng + Biz / after merge |
| 12.1 | Configured | Owner's baseline: 22 profile views, fewer than 50 searches, one call click, one chat click, zero bookings/site clicks; screenshot period not supplied. Establish clean post-launch reporting, exclude QA where possible. | Biz + Eng / week 1 |
| 12.2 | Pending | Use search query, page and lead outcome data for prioritized improvements. | Eng / monthly |
| 12.3 | N/A | No approved advertising budget; do not buy traffic until lead tracking verified. | Biz / if requested |
| 13.1 | Verified | Reviewed official Next 16 lint migration, Netlify preview protections, Google reporting and Supabase security options. | Eng / weekly |
| 13.2 | Configured | Existing recurring platform update watch; tracker records decisions. No untested feature rollout; lint migration and preview isolation queued. | Eng / next update |

## Priorities and release gates
- P1: end-to-end durable lead save, inbox notification receipt, retry/duplicate/abuse prevention; do not send real dispatches. Test authorized synthetic submissions only.
- P1: preview build and smoke test before merge, confirm production code and canonical host afterward.
- P2: Next 16 lint CLI migration with lockfile and separate CI verification; rate-limit strategy, backup/restore rehearsal, accessibility and performance, directory/review work.
- Supabase advisor: review leaked-password protection availability, investigate existing policy warnings before modifying working RLS. No paid upgrade without approval.
- Google Search Console: recent reporting options may help when available; do not confuse live indexability with actual indexing.
- Netlify deploy previews have a noindex header by default; verify actual header and preview environment isolation. No new paid protection without approval.

Official references: [Next.js 16 migration](https://nextjs.org/docs/app/guides/upgrading/version-16), [Netlify Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/), [Google Search Central](https://developers.google.com/search), [Supabase Auth security](https://supabase.com/docs/guides/auth/password-security).

Maintenance cadence: release-day smoke tests, weekly indexing/lead/chart/profile checks, monthly conversion and organic performance review, quarterly access/dependencies/restore and privacy review. Only the existing weekly platform-update watch is scheduled; other cadence items are recommended.
