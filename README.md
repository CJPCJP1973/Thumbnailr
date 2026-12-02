# Thumbnailr (standalone, one-time purchase)

1. Create a one-time Product + Price in Stripe; copy the Price ID.
2. Create an Upstash Redis database (Vercel Marketplace works).
3. Copy `.env.example` to `.env.local` and fill it in. Never commit keys.
4. `npm install && npm run dev`
5. Local webhook testing: `stripe listen --forward-to localhost:3000/api/webhook` (use the printed whsec_ as STRIPE_WEBHOOK_SECRET).
6. Deploy to Vercel, add the same env vars, then add a Stripe webhook endpoint
   `https://YOUR_DOMAIN/api/webhook` for `checkout.session.completed` and `checkout.session.async_payment_succeeded`.

Notes: access is tied to a browser cookie (no accounts). Clearing cookies loses access and resets the free counter; add sign-in or an email-based restore before heavy launch.
