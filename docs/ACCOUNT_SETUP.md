# Rusukh account setup

The account client uses Supabase email/password auth, not Google or Firebase. Use the **KTYRA** project only.

1. In Supabase Authentication > URL Configuration, set Site URL to https://rusukh-ktyra.vercel.app and allow https://rusukh-ktyra.vercel.app/?account=welcome and https://rusukh-ktyra.vercel.app/?account=recovery. Add equivalent exact URLs for any other approved domains.
2. Keep email confirmation enabled. Configure a custom SMTP sender for public signup and password recovery; Supabase's default test email sender is restricted. Test registration, confirmation and password reset from a real external email before public launch.
3. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in Vercel. Never use a service-role key or DB password in frontend code.
4. The SQL schema is already applied to the authorized project; don't replay blindly. Private circle tables cannot be queried directly by visitors; RPCs check verified accounts and membership.
5. Guest progress stays local. Existing Firebase accounts and cloud data are not migrated. Users may choose to import their local guest progress at sign-in.

Production is deliberately gated by VITE_SUPABASE_AUTH_READY=false until public email confirmation and recovery work. After configuring and testing SMTP and redirect URLs, set it to true and rebuild. Preview uses the project credentials for controlled testing.
