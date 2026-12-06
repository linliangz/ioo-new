# Deploy IOO.PRO on Cloudflare Workers

This app builds with TanStack Start and Nitro's `cloudflare-module` preset. Lovable hosting is not required. The npm package `@lovable.dev/vite-tanstack-config` is only the Vite plugin wrapper; the Worker is deployed with Wrangler from this repo.

Do not attach `ioo.pro` until the workers.dev URL has been checked. The Wrangler config in this repo has no custom domain, so `wrangler deploy` does not change DNS.

## What the build produces

`bun run build` writes:

- `.output/server/index.mjs` — Worker entry
- `.output/public/` — static assets, including `/docs/*.pdf` and `robots.txt`
- `.output/server/wrangler.json` — Nitro merges the root `wrangler.jsonc` (name `ioo-pro`, compatibility date, `SUPABASE_URL`) and fills in `main` and `assets`

## One-time setup

1. Install dependencies: `bun install`
2. Install Wrangler is already a dev dependency. Log in with an API token that can edit Workers scripts on the Cloudflare account that owns `ioo.pro`. Do not paste the token into chat or commit it.

   ```bash
   wrangler login
   # or, for CI:
   # export CLOUDFLARE_API_TOKEN=...
   ```

3. Build, then set secrets on the **new** worker `ioo-pro`. Wrangler reads the secret from stdin. Do not pass secret values as arguments.

   ```bash
   bun run build
   wrangler secret put SUPABASE_SERVICE_ROLE_KEY --config .output/server/wrangler.json
   wrangler secret put RESEND_API_KEY --config .output/server/wrangler.json
   wrangler secret put IOO_WORKFLOW_NOTIFICATION_FROM --config .output/server/wrangler.json
   wrangler secret put IOO_WORKFLOW_NOTIFICATION_FROM_NAME --config .output/server/wrangler.json
   wrangler secret put IOO_WORKFLOW_NOTIFICATION_REPLY_TO --config .output/server/wrangler.json
   wrangler secret put IOO_WORKFLOW_NOTIFICATION_TO --config .output/server/wrangler.json
   ```

   `SUPABASE_URL` is a non-secret var already set in `wrangler.jsonc` to `https://xgumgkrltuxawqjvhyeg.supabase.co`.

   Copy the Resend key and the notification addresses from the existing worker `ioo-industrial-optics-online` (Cloudflare dashboard → that worker → Settings → Variables). The From address must be a sender Resend has already verified for `ioo.pro` (the domain already has Resend DKIM on `resend._domainkey.ioo.pro`).

## Deploy (does not change ioo.pro)

```bash
bun run build
wrangler deploy --config .output/server/wrangler.json
```

Open the `*.workers.dev` URL Wrangler prints.

Check:

- `/` has no June 2026 Automate banner
- `/products` HTML contains lighting series names (view source, not only after JavaScript)
- `/vision-test-platform` and `/mounting` load
- `/checkout` and `/cart` are 404
- `/sitemap.xml` lists `/vision-test-platform`, `/mounting`, and `/products/<series-slug>`
- Submit the quote form with a test address. A row appears in Supabase `ioo_workflow_requests`, and the notification inbox receives mail. If a secret is missing, the form shows an error and does not pretend the lead was sent.

## DNS cutover (do this only after the checks above)

Observed DNS on the `ioo.pro` zone before this change. Re-check the dashboard before editing; do not delete mail records.

| Record | Current | Action |
| --- | --- | --- |
| `A ioo.pro` → `185.158.133.1`, DNS only (grey cloud) | Lovable origin | Delete this record when attaching the new Worker |
| `CNAME www` → `ioo.pro`, proxied | Follows the apex | Replace by the custom domain below |
| `A test.ioo.pro` → `185.158.133.1`, DNS only | Same origin, currently returns 403 | Leave it unless you want the test host on the new Worker |
| MX `ioo.pro` → Zoho (`mx.zoho.com`, `mx2`, `mx3`) | Inbox | Keep |
| TXT SPF, Zoho DKIM, Resend DKIM, Google site verification, SES on `send.ioo.pro` | Mail and search | Keep |
| TXT `_lovable.ioo.pro` (and www / test) | Lovable domain check | Delete only after Lovable is cancelled |

Worker routes on the **old** script `ioo-industrial-optics-online`:

- `ioo.pro/*`
- `www.ioo.pro/*`

Those routes do nothing for the apex today because the apex is not proxied. The moment `ioo.pro` is proxied, the old route would steal traffic. Remove both routes **before** you proxy the hostnames onto `ioo-pro`.

Then attach the new worker (Cloudflare dashboard → Workers → `ioo-pro` → Settings → Domains & Routes → Add → Custom domain):

1. Remove routes `ioo.pro/*` and `www.ioo.pro/*` from `ioo-industrial-optics-online`.
2. Delete the grey-cloud `A` record for `ioo.pro` (`185.158.133.1`).
3. Add custom domain `ioo.pro` on worker `ioo-pro`. Cloudflare creates a proxied apex record.
4. Add custom domain `www.ioo.pro` on worker `ioo-pro`.
5. Confirm `https://ioo.pro` and `https://www.ioo.pro` show this build (no Automate banner, `/vision-test-platform` exists, `/checkout` 404).
6. Leave MX, SPF, DKIM, Google verification, and `send.ioo.pro` as they are.
7. After a day of stable traffic, cancel the Lovable project and remove the `_lovable` TXT records. The old worker can be deleted after that so it cannot be reattached.

## Environment names

Browser (optional, build time):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_IOO_API_BASE_URL` (unused by the quote form)

Worker runtime:

- `SUPABASE_URL` (var, already in wrangler.jsonc)
- `SUPABASE_SERVICE_ROLE_KEY` (secret)
- `RESEND_API_KEY` (secret)
- `IOO_WORKFLOW_NOTIFICATION_FROM` (secret or var)
- `IOO_WORKFLOW_NOTIFICATION_FROM_NAME` (optional)
- `IOO_WORKFLOW_NOTIFICATION_REPLY_TO` (optional)
- `IOO_WORKFLOW_NOTIFICATION_TO` (secret or var)

Quote rows are inserted with the service role into `public.ioo_workflow_requests`. The anon key is not used for that write.

## Spec PDFs still needed

Supabase Storage is empty. The site links placeholder PDFs:

- `/docs/ioo-vision-test-platform-spec-placeholder.pdf`
- `/docs/ioo-flexible-mounts-spec-placeholder.pdf`

Replace those files in `public/docs/` with unbranded IOO.PRO sheets. Do not publish the supplier catalog or the TME flyer. The pages list the missing drawings (dimensions, US wiring, PLC I/O, mount load ratings).
