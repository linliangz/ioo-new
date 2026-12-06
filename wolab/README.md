# WOLAB

Marketing site for [wolab.com](https://wolab.com). Ready-to-use motorized optical test platforms. Quote first: there is no cart and there are no list prices.

This app lives in `wolab/` and deploys as its own Cloudflare Worker, named `wolab`. It does not share a build with the site at the repository root.

## Stack

TanStack Start, Vite, Tailwind CSS, and Nitro's `cloudflare-module` preset. `npm run build` emits a Worker plus static assets under `wolab/.output/`.

## Local

```bash
cd wolab
npm install
npm run dev
```

Open http://127.0.0.1:5174.

Product copy and the image slots live in one file: `src/data/catalog.ts`. Set `image.src` to a path in `public/` (for example `/images/wo-p180.webp`) to replace a line illustration. Leave it `null` until a real photo exists.

### Quote form without env vars

`npm run dev` with `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `QUOTE_NOTIFY_TO`, and `QUOTE_FROM` unset still accepts a quote. The dev server logs the submission as JSON (`event: "wolab_quote_logged"`) and the page shows a reference number. Nothing is written to Supabase and no email is sent.

A production build does not do that. If those variables are missing on the worker, the form tells the visitor that delivery is not configured, and the worker log still records the submission so it is not dropped silently.

To exercise the real path locally, copy `.env.example` to `.env` and fill it in. `.env` is gitignored. Do not commit keys.

## Build

```bash
cd wolab
npm install
npm test
npm run build
```

The build writes:

- `.output/server/index.mjs` — Worker entry
- `.output/public/` — static assets, including `robots.txt`, `favicon.svg`, and `og.png`
- `.output/server/wrangler.json` — Nitro merges `wrangler.jsonc` (name `wolab`) and fills in `main` and `assets`

Check that `.output/server/wrangler.json` has `"name": "wolab"` before you deploy.

## Database

Run `supabase/migrations/20261206120000_wolab_quote_requests.sql` on the Supabase project you point `SUPABASE_URL` at. It creates `public.wolab_quote_requests`, enables row level security, and grants no access to `anon` or `authenticated`. The Worker inserts with the service role, which bypasses RLS. Do not add a public insert policy.

The insert goes through the Supabase REST endpoint `POST /rest/v1/wolab_quote_requests`.

## Deploy

Deploy from this directory, after the build. This does not attach `wolab.com`. Add the custom domain in the Cloudflare dashboard only after the `workers.dev` URL looks right. `wrangler.jsonc` has no routes, so a normal deploy does not change DNS.

Log in with a token that can edit Workers on the account that will own `wolab`. Do not paste the token into chat or commit it.

```bash
cd wolab
npm run build
npx wrangler secret put SUPABASE_URL --config .output/server/wrangler.json
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY --config .output/server/wrangler.json
npx wrangler secret put RESEND_API_KEY --config .output/server/wrangler.json
npx wrangler secret put QUOTE_NOTIFY_TO --config .output/server/wrangler.json
npx wrangler secret put QUOTE_FROM --config .output/server/wrangler.json
npx wrangler deploy --config .output/server/wrangler.json
```

`wrangler secret put` reads the value from stdin. Do not pass secrets as command arguments.

`QUOTE_NOTIFY_TO` may list several addresses separated by commas. The email API receives `to` as a flat string array. `QUOTE_FROM` must be a sender the email provider has already verified, for example `WOLAB <quotes@wolab.com>`.

### Env vars

| Name | Where | Purpose |
| --- | --- | --- |
| `SUPABASE_URL` | Worker secret or var | Project URL, `https://<project>.supabase.co`, no path |
| `SUPABASE_SERVICE_ROLE_KEY` | Worker secret | Inserts into `wolab_quote_requests` |
| `RESEND_API_KEY` | Worker secret | Sends the notification |
| `QUOTE_NOTIFY_TO` | Worker secret | Inbox or comma-separated inboxes |
| `QUOTE_FROM` | Worker secret | Verified From address |

None of these are committed. The anon key is not used.

After deploy, submit a quote against the `workers.dev` host and confirm a row in `wolab_quote_requests` plus a notification email. The page shows a `WQ-` reference.

## Pages

`/`, `/platforms`, `/platforms/WO-P180` (and the other models), `/about`, `/quote`, `/contact`, `/sitemap.xml`, `/robots.txt`.
