# Phase 1 launch checklist

This branch replaces the preview-only workflow with real database submissions and staff authentication. It is not a production release.

## Coordinated cutover
1. Use a test Supabase project (or a verified isolated environment) for form and authentication tests. Do not submit test requests to the production project from a deploy preview.
2. Create the intended staff users in Supabase Auth; set trusted app_metadata `singh_staff: true` on each via the administrator API/dashboard. Do not set user_metadata and do not commit passwords, admin keys, or customer data. Disable public self-registration if not needed.
3. Confirm email/password provider and invite/reset flows. Staff must use their own credentials.
4. Validate the SQL in `database/phase-1-access-control.sql` against the staging schema, then coordinate the production application and frontend cutover. The older frontend requests inserted row data and will fail once public reads are restricted. Do not reopen public select to fix old clients.
5. Remove the obsolete public PIN environment variable after the replacement is live; rotate any reused credentials.
6. Verify the matching deployment, staff logins, sign-out, and all three forms. Staff must see submissions; public and ordinary authenticated users must not read or update them. Confirm the gallery is public read-only and staff can add, edit, delete actual photos.
7. Set up and verify request notifications, spam protection/rate limiting, phone fallback and a real photo gallery before business launch. The form confirms saved data, not technician dispatch. No live email/SMS notification is included yet.
8. Confirm business details and domain ownership; only then connect permanent domain and update SEO metadata.

## Acceptance checks
- Unconfigured database/network error does not produce a success message.
- Successful insert returns a client-generated UUID without selecting private records.
- Public users cannot change status or notes, ordinary authenticated users cannot access staff records, approved staff can read/update records.
- Contact inbox is visible to staff only; read-only business settings do not falsely claim persistence.
- Public gallery cannot be modified without staff authorization.
- No fake customer records are displayed.
- No changes to production database or main branch are made by preparing this branch.
