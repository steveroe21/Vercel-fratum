# FRATUM

The shop for FRATUM: streetwear in numbered drops. 30 pieces a drop. Never restocked. #001 on the shoulder is the drop number.

Current drop: **#001 — Dubai** (heavyweight tee in jet).

## What's here

The site is plain HTML, CSS and JavaScript at the top of this repository, with no build step.

```
  index.html            home: the glitch hero and the Drop #001 waitlist
  shop.html             the full shop, kept for launch (not indexed by search engines)
  api/waitlist.js       saves waitlist sign-ups in the Neon Postgres database (DATABASE_URL)
  OLDINDEX            the shop: hero, Drop #001, story, how drops work, sizing, FAQ, sign-up
  404.html              not-found page
  vercel.json           Vercel settings (static site, caching and security headers)
  img/                  hero image and the Drop #001 tee photos (used where 3D isn't available)
  3d/                   the 3D tee: mesh (tee.bin, tee.json) and the photos wrapped onto it
  tee3d.js              the 3D viewer (WebGL 2, no libraries)
  fonts/                Archivo Expanded, Archivo, DM Mono (self-hosted)
  favicon.*, apple-touch-icon.png, og.jpg   icons and the link-preview image
```

## Deploying

Vercel deploys from this repository:

- **Root Directory:** the repository root
- **Framework Preset:** Other (set in `vercel.json`)
- Every push to `main` goes to production; other branches get preview links.

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Waitlist

Sign-ups go into the `waitlist` table (email, size, drop_no, created_at) of the `fratum-waitlist` Neon database, connected to this Vercel project. See them in Vercel: Storage → fratum-waitlist → Open in Neon (Tables), and export to CSV from there.

## Not connected yet

- **Payments:** the bag works, but checkout shows a "Checkout opens at launch" notice. No payment is taken.
- **Sign-ups:** the "Notify me" form doesn't store emails yet.
- **Placeholders:** price (€85), fabric, measurements and delivery text are samples.

## History

The earlier Next.js version of the shop (May 2026) is kept on the `archive/nextjs-may-2026` branch.

## /secret

`secret.html` (served at `/secret`) is a hidden page: nothing on the site links to it, it is `noindex, nofollow`
(meta tag and `X-Robots-Tag` header), and it is deliberately **not** listed in `robots.txt`, because that file is public.
Visitors who find it can claim a coffee with the founder and a 1/1 tee.

- Claims go to `api/secret.js` → Neon table `secret_finders` (name, email, emirate, Instagram, time).
- Only the first `SECRET_COFFEES` finders can claim (Vercel environment variable; 10 if not set). Change it in
  Vercel → Settings → Environment Variables, then redeploy.
- To see claims: Vercel → Storage → fratum-waitlist → open in Neon → Tables → `secret_finders`.
