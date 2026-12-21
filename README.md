# viewisely.com

Static website for Viewisely, hosted on GitHub Pages.

- `index.html`: home page, with the waitlist
- `my-wishes/`: sign in with an email code and see the wishes sent from the app
- `privacy/`: privacy policy
- `assets/config.js`: the Supabase address and public key (fill in after setup)
- `assets/core.js`: generated from the app by `build_core.py`, so the site shows wishes exactly like the app
- `supabase/setup.sql`: run once in Supabase's SQL Editor
- `supabase/email-template.html`: paste into Supabase's "Magic Link" email template
- Preview without a server: open `my-wishes/?demo`
