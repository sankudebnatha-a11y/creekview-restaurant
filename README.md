# CREEKVIEW Lawns & Restaurant — website starter

A responsive restaurant website with online table-booking requests, live-event listings, menu listings and a private admin dashboard.

## Included
- Public homepage with restaurant details, menu, events and booking form
- Private admin login using Supabase Phone + Password
- Admin-only booking management (confirm/cancel)
- Add/delete live events and menu items
- Edit restaurant name, location, contact number and hero-image URL
- Supabase Row Level Security policies; no public admin registration

## 1. Create Supabase project
1. Create a project at https://supabase.com.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. In **Project Settings → API**, copy the Project URL and anon/public key.
4. Copy `.env.example` to `.env.local` and fill in those two values.

## 2. Create the only admin account
1. In Supabase **Authentication → Providers**, enable Phone authentication and ensure password sign-in is enabled.
2. In **Authentication → Users**, create the one administrator account using the owner's mobile number and a new strong password. Do not use a password shared in a chat.
3. Verify the phone number using the Supabase-supported verification method for your project.
4. Copy that user's UUID from the Users page.
5. In SQL Editor run:
   `insert into public.admin_users (user_id) values ('YOUR-AUTH-USER-UUID');`
6. Disable public sign-ups in Authentication settings. Do not create any other admin user.

The website checks the signed-in user's UUID against `admin_users`; knowing the login URL alone does not grant access. Keep the Supabase service-role key private and never add it to browser code.

## 3. Run locally
Install Node.js 20 or later, then:
```bash
npm install
npm run dev
```
Open http://localhost:3000. Admin: http://localhost:3000/admin.

## 4. Deploy
Deploy the project to Vercel (or another Next.js host), add the same two environment variables, and connect your domain after deployment. The site is not public/live until this deployment and Supabase setup are completed.

## Notes / next production steps
- Booking submissions are stored in the database. This starter does not yet send WhatsApp notifications, SMS or email.
- Event/menu image fields currently accept public image URLs. For direct phone photo uploads, create a Supabase Storage bucket and add storage policies before enabling uploads.
- Booking requests are not automatically confirmed and this starter does not yet prevent overlapping table reservations. Add table inventory and a database transaction/constraint before accepting confirmed reservations.
- Change admin passwords only through the Supabase Auth account process. Use a long unique password and enable available MFA protections.
- Configure backups, rate limiting / CAPTCHA on the public booking form, privacy notice and terms before production use.
