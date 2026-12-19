# Kovaent private waitlist setup

The site supports two honest delivery modes:

1. **Configured mode:** signup -> private Supabase table -> Resend email to `kovaent.ai@gmail.com`. Only Ali's authenticated owner account can read entries.
2. **Preview fallback:** if Supabase is not configured, signup -> FormSubmit email only. The confirmation explicitly says email-only and does not claim a database write.

## 1. Create the private database

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste the contents of `supabase/schema.sql`, and run it.
3. This creates `public.waitlist`, enables Row Level Security, removes public access, and adds a SELECT policy only for `ali.khattab3008@gmail.com`.
4. There is deliberately **no public INSERT policy**. Signups are written only by the Edge Function using a server-side secret.

## 2. Create Ali's owner login

1. In Supabase, open **Authentication -> Users -> Add user**.
2. Use email `ali.khattab3008@gmail.com` and your chosen private owner password.
3. Confirm the user/email in the Supabase dashboard.
4. Do not enable public sign-ups for the owner dashboard. The website has no registration form.
5. After deployment, visit `#owner` on the site or use **Owner login** in the footer.

The UI checks the email, and the database independently checks it again through RLS. Hiding the dashboard link is not the security mechanism.

## 3. Connect owner email notifications with Resend

1. Create an account at [resend.com](https://resend.com) and create an API key.
2. For an initial test, `Kovaent Waitlist <onboarding@resend.dev>` can be used as the sender. Resend's test sender normally only delivers to the email address attached to your Resend account.
3. For production sending to any address, verify your own sending domain in Resend and use something like `Kovaent Waitlist <waitlist@your-domain.com>`.
4. Keep the Resend key out of the frontend and out of Git.

## 4. Deploy the signup Edge Function

Install and authenticate the Supabase CLI, then from this project directory:

```bash
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set \
  RESEND_API_KEY="re_REPLACE_ME" \
  RESEND_FROM_EMAIL="Kovaent Waitlist <onboarding@resend.dev>" \
  KOVAENT_NOTIFICATION_EMAIL="kovaent.ai@gmail.com" \
  ALLOWED_ORIGIN="https://YOUR_PUBLIC_SITE_DOMAIN"
supabase functions deploy waitlist-signup --no-verify-jwt
```

`SUPABASE_URL` and the server key are supplied by the Supabase function runtime. The function supports both newer `SUPABASE_SECRET_KEYS` and legacy `SUPABASE_SERVICE_ROLE_KEY` environments.

**Never** put a service-role key, secret key, or Resend key in `.env.local`, React code, or the public website.

## 5. Configure the website

Copy `.env.example` to `.env.local` and fill in:

```bash
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_PUBLIC_KEY
```

A legacy Supabase anon key also works as `VITE_SUPABASE_ANON_KEY`. Publishable/anon keys are safe in the browser only with the included RLS rules installed. They are not database-admin keys.

Restart the dev server or rebuild after changing environment variables.

## 6. Test it

1. Submit a real waitlist request from the public site.
2. Open `#owner` and sign in as `ali.khattab3008@gmail.com`.
3. Refresh the dashboard. The entry should appear with plan, billing, time, bonus, and notification status.
4. Check `kovaent.ai@gmail.com` for the owner notification.
5. If the entry says **Pending**, it is still safely stored. Hover the notification status or inspect `notification_error` in Supabase to diagnose Resend configuration.
6. Use search, plan filters, and **Export CSV** to verify the owner tools.

## Fallback note

Without the frontend Supabase variables, the site uses FormSubmit's AJAX endpoint. The first FormSubmit submission to a new recipient requires the recipient to confirm an activation email. That fallback does not provide a private database or owner dashboard.
