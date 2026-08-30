# Garage Sale Pages (v2)

Free, invite-only platform for simple garage sale pages. Sellers create a page from their phone, buyers contact them via WhatsApp (`wa.me` links, no WhatsApp API), and sellers flip item statuses themselves (available / reserved / sold).

Evolution of [moving-sale (v1)](https://github.com/radekDIB/moving-sale) — the single-page Hoi An sale.

**Status:** walking skeleton. No features yet — this repo exists so every next PR ships a Vercel preview.

## Tech stack

- Next.js (App Router, SSR/ISR) on Vercel free tier
- Postgres on Neon (free tier)
- Photos in Cloudflare R2, processed once on upload (sharp: EXIF rotation, strip metadata/GPS, ≤300 KB)
- One daily cron enforcing page TTL (7 days, +7 extension max 2×)
- Admin panel behind a single password from an env var
- Fixed cost: $0

## Key product rules (binding decisions D1–D12, see PRD v2.4)

- No WhatsApp API / OTP / SMS. Seller auth = secret edit link (token ≥128 bit, only its hash stored).
- Pages are private by design: **noindex meta + robots.txt disallow-all + `X-Robots-Tag` on every response** (already wired in this skeleton).
- Public URLs = readable slug + random tail, e.g. `/hoi-an-radek-x7k9`; per-item paths `/{slug}/i/{item}` with per-item OG previews.
- Growth by invitation only; hard cap on active pages (starts at 25).

## Local development

```bash
npm install
cp .env.example .env.local   # fill in values (not needed for the skeleton yet)
npm run dev
```

Open http://localhost:3000.

## One-time setup checklist (~30 min, owner: Radek)

1. **Neon** — create a free account and a Postgres project; copy the connection string into `DATABASE_URL`.
2. **Cloudflare R2** — create a free account, a bucket (e.g. `garage-sale-photos`), and an S3 API token; fill in the `R2_*` variables.
3. **Vercel** — import this GitHub repo (framework preset: Next.js, defaults are fine). Auto-deploy: every PR gets a preview URL, merge to `main` = production.
4. **Env vars in Vercel** — Project → Settings → Environment Variables: paste everything from `.env.example` with real values. Set a strong `ADMIN_PASSWORD`.
5. Nothing else. Deploy = `git push` (same flow as v1).

> Steps 1–2 and 4 are only required once we start the database/photos iterations. Step 3 is worth doing right after merging this PR so previews work from day one.

## Environment variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon Postgres connection string |
| `R2_ACCOUNT_ID` | Cloudflare account ID |
| `R2_ACCESS_KEY_ID` / `R2_SECRET_ACCESS_KEY` | R2 S3 API credentials |
| `R2_BUCKET` | R2 bucket name for photos |
| `R2_PUBLIC_BASE_URL` | Public base URL for serving photos |
| `ADMIN_PASSWORD` | Single password protecting the admin panel |
| `APP_BASE_URL` | Canonical base URL of the app |

## Process

Backlog and statuses live in Jira (project **GAR**, doneitbetter.atlassian.net). Per-ticket loop: code → branch + PR → Vercel preview → Radek tests on his phone → merge to `main` = production → ticket Done.

---

Built by [dib.pro](https://dib.pro). Donations via Buy Me a Coffee (link TBD, GAR-31).
