# IOO — Iteration Notes

## What changed in this iteration

- **Navigation**: Top nav simplified to Home / Lighting / Applications / Selection Assistant / Partners / Contact. Sticky "Talk to an Engineer" CTA added in header (desktop + mobile).
- **Homepage**: New hero headline + subheadline. Added a 3-card role-based entry (System Integrators → Distributors / Channel Partners → OEM / End Users), each with value statement and CTA.
- **Lighting page** (`/lighting`): Restructured into category cards for Bar, Ring, Backlight, Coaxial, Dome, Spot, Custom — each with Typical Use, Strengths, and a "View Specs" CTA. Added a filter shell (geometry filter is wired; working distance and application-difficulty filters are presentation-only in this pass).
- **Application Center** (`/applications`): Kept industry focus (food packaging, electronics manufacturing). Added four challenge-based blocks — Glare on Reflective Surfaces, Large FOV, Tight Mechanical Space, High-Speed Lines — each with problem → suggested direction → verification.
- **Selection Assistant** (`/selector` + `/selector/results`): Added input validation (part description + inspection goal required, with inline error state). Output panel restructured into 1. Recommended Direction → 2. Why → 3. Risks/Unknowns → 4. Next Validation Step. Candidate IOO families remain below.
- **RFQ / WorkflowForm**: Added loading, success, and inline error states. Added required-field guard, email format check, and minimum-length quality guard for the application/message/capability summary field (default 30 chars).
- **Partners**: Added "Why partner with IOO" section (Technical Support, Response Speed, Channel Collaboration). Primary CTA renamed to "Apply as Channel Partner". Claims kept realistic — no pricing, warranty, or shipping commitments.
- **Design pass**: Unified card padding/radius (`rounded-lg`, `p-4`), heading hierarchy (`text-base font-bold text-navy`), button styles (primary navy / amber accent for CTAs), and responsive grid behavior on mobile.

## TEST vs PROD data configuration

The site reads catalog data from a single Supabase project configured in
`src/lib/supabase.ts` (hardened against placeholder/`undefined` env values; falls
back to the verified IOO Supabase project URL).

To switch between TEST/STAGING and PROD:

- **TEST/STAGING (default for this iteration)**:
  Set in `.env`:
  ```
  VITE_SUPABASE_URL=<staging-url>
  VITE_SUPABASE_ANON_KEY=<staging-anon-key>
  VITE_IOO_API_BASE_URL=          # empty → workflow submits run in local-prototype mode only
  ```
  In this mode `submitWorkflow()` returns `mode: "local-prototype"` — RFQ / sample /
  document / partner submissions are captured in the UI for review only and are
  NOT POSTed to any production endpoint.

- **PROD (disabled by default — do NOT enable automatically)**:
  Set `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` to the production project
  and set `VITE_IOO_API_BASE_URL` to the production backend proxy. Only do this
  after the production backend has been signed off; the proxy must enforce
  manual-review-only semantics on every workflow endpoint (no auto-quote, no
  auto-shipment, no auto-approval).

`SERVICE_ROLE` keys are never used in client code.

## What is mock vs functional

| Area | Status |
| --- | --- |
| Catalog reads (`/lighting`, `/products`, `/products/:slug`) | **Functional** — live Supabase `public_product_series` / `public_product_models` |
| Lighting category cards (Typical Use / Strengths) | **Static editorial copy** (curated in `src/routes/lighting.tsx`) |
| Lighting page filters: geometry | **Functional** (client-side) |
| Lighting page filters: working distance, application difficulty | **Mock / UI-ready** — no filtering applied yet |
| Application challenges blocks | **Static editorial copy** |
| Selection Assistant recommendation logic | **Heuristic** (rule-based in `selector.results.tsx::analyze`) — manual engineer review still required |
| RFQ / partner / contact forms | **Functional UI**, submits via `submitWorkflow()` → local-prototype mode unless `VITE_IOO_API_BASE_URL` is set |
| Workflow backend proxy | **Not connected** in this build (intentional) |
