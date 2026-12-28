# Singh Truck & Trailer Repair

Production: https://www.singhtruckrepairs.com/
Phone/text: 469-929-4007 | Email: singhtrucksrepair@gmail.com

Mobile commercial heavy-duty truck and trailer repair within a 30-mile radius of Parker, TX. No customer-facing storefront. Dispatch hours are 8 AM–10 PM Central daily, with no overnight dispatch. Availability is confirmed by phone or text.

## Stack and operation
- Next.js App Router, TypeScript, Tailwind CSS, Lucide icons.
- GitHub main branch deploys through Netlify; review changes in pull requests and test the deploy preview first.
- Supabase PostgreSQL persists inquiries and gallery records. Row level security restricts inquiry reads and updates to authorized staff.
- Netlify Forms forwards dispatch inquiries to the business inbox. A successful database insert precedes notification submission. Notification acceptance is not proof of inbox delivery; verify actual emails and follow up on failures.
- Admin access uses Supabase Auth and the staff app_metadata claim; there is no shared PIN or browser-only lead fallback.
- Google Tag Manager and Google Analytics measure public production paths only. See the analytics setup document; never add duplicate tags or send customer information to analytics.

## Local development
Use the Node version specified by the current hosting configuration, install dependencies with `npm ci`, run `npm run dev` and `npm run build`. The existing lint script requires migration to the ESLint CLI for Next.js 16; a successful build is not a lint pass.

Set the project-specific `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `NEXT_PUBLIC_SITE_URL` in the appropriate environment, never commit credentials or server-only keys. Use isolated test data in previews, not customer records.

## Public routes
Home, services, roadside assistance, service areas, fleet services, about, gallery, FAQs, contact, privacy policy, terms and service disclaimer. The five service categories are commercial tire service, brakes, air suspension/systems, electrical/jump-starts, and mobile roadside service. Service images are illustrative unless verified as company photos.

## Release checklist
See [Website launch checklist](docs/website-launch-checklist.md). Confirm build, preview, HTTPS, links, form persistence and actual email receipt, database role restrictions, SEO, GA events and rollback before release. Do not submit real customer or dispatch tests without approval. Use Netlify's prior successful deployment to roll back code if needed; handle database backups separately.
