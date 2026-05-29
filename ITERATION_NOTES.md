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

---

## Iteration v2 notes

### What changed
- **Contact form (`/contact`)**: now uses per-field inline validation, work-email heuristic (blocks common free-mail domains on the "Work Email" field), 20-char minimum on `message`, `topic` is required, custom success block.
- **WorkflowForm component**: gained `successTitle`, `successMessage`, `extraPayload` props and renders an aria-live success/error region. Submit states are explicit: `idle → submitting → success | error`. Error fallback text is now the literal "Submission failed. Please retry or contact us directly."
- **Selector Assistant results (`/selector/results`)**: when required inputs (`part` < 4 chars, missing `inspectionGoal`) are not present, the page renders a structured "Insufficient Input" panel with both "Back to selector" and "Request engineer follow-up" CTAs instead of weak/empty output. The 4-section structure (Direction / Why / Risks / Next step) is always rendered when inputs are sufficient, and the 4th section now contains an explicit "Request engineer follow-up" CTA pointing at `/contact`.
- **Home (`/`)**: added a one-line trust statement under the hero CTAs — "Recommendations are reviewed by IOO engineering before final confirmation." — without altering CTA hierarchy.

### Validation rules added
| Field | Rule |
| --- | --- |
| `name` | required, trimmed |
| `email` | required, RFC-shape regex, work-email heuristic when label contains "Work Email" |
| `topic` | required (Contact form) |
| `message` | required, ≥ 20 chars (Contact); generic ≥ 30 chars elsewhere via `minSummaryLength` |
| Selector `part` | ≥ 4 chars before submit |
| Selector `inspectionGoal` | required before submit |

### Submit states
- `idle` — form interactive, no banner.
- `submitting` — submit button shows "Submitting…", disabled.
- `success` — replaces the form with an aria-live status block: "Your inquiry has been received for manual engineering review."
- `error` — inline aria-live banner: "Submission failed. Please retry or contact us directly." Individual field errors render below their inputs in amber.

### Data model (single inquiry surface)
Both Contact submissions and Selector follow-ups should land in one logical inquiry table with fields:
`id (uuid) · created_at · source_page (contact|selector) · name · company · role · email · phone · topic · application_summary · timeline · payload_json · status (default 'new')`.
The frontend already tags Contact submissions with `source_page: "contact"` via `extraPayload`. The Selector results page POSTs the full session under `selector/sessions`.

### TEST vs PROD switch
Same single switch as v1, documented above: `VITE_IOO_API_BASE_URL` (empty → TEST/STAGING local-prototype mode, no production POST). Supabase catalog reads continue to use `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`. PROD is intentionally **disabled by default** — `VITE_IOO_API_BASE_URL` must be set explicitly, and only after the backend proxy enforces manual-review semantics on every workflow endpoint.

### Guardrails
- If the workflow backend is not configured (env missing), the UI does NOT silently succeed — the success block clearly labels it as "Captured (prototype)" with the manual-review badge so reviewers know the submission was not sent to a production endpoint.
- `SERVICE_ROLE` keys remain server-only; no admin client is referenced from the browser bundle.

### Known limitations
- Inquiry persistence on the backend depends on the proxy at `VITE_IOO_API_BASE_URL`. In this preview the value is empty, so submissions are captured locally only.
- Working-distance and application-difficulty filters on `/lighting` are still UI-only.
- Selector heuristic is rule-based; engineer review remains mandatory.

---

## Iteration v3 notes

### Validation behavior added
- `WorkflowForm` now tracks per-field `touched` state and a `submitAttempted` flag.
  Field-level error styling and helper text appear only after the field is blurred
  or after the first submit attempt — never on initial render.
- Live re-validation: once a field has surfaced an error, edits to that field
  clear the error as soon as the value becomes valid.
- The submit handler re-runs full validation before POSTing. Submission is
  blocked while any field is invalid, regardless of native `required` attributes.

### Submit states implemented
Explicit, mutually exclusive states in `WorkflowForm`:
- `idle` — form interactive, no banner.
- `submitting` — button disabled, shows spinner + "Submitting…".
- `success` — form is replaced by an aria-live success panel:
  "Your inquiry has been received for manual engineering review." plus a
  "Send another inquiry" button that resets the form (`formKey` bumped to
  re-mount inputs and clear values).
- `error` — inline aria-live amber banner with default copy:
  "Submission failed. Please retry. If the issue persists, use Talk to an Engineer."
  (overridable via `failureMessage`).

### Selector output contract (4 sections)
`/selector/results` always renders the same 4-card shell:
1. Recommended Lighting Direction
2. Why This Is Recommended
3. Risks / Unknowns
4. Next Validation Step (with "Request engineer follow-up" CTA → `/contact`)

When required inputs are missing (`part` < 4 chars OR no `inspectionGoal`),
the page renders a single "Insufficient Input" card that reuses the same
shell and surfaces both "Back to selector" and "Request engineer follow-up"
CTAs — no blank or partial output is ever shown.

### Unified inquiry payload model
Both Contact and Selector follow-up submissions are normalized to:
```
{ source_page, name, email, topic_or_goal, summary_or_message, status, created_at }
```
Contact form tags submissions via `extraPayload: { source_page: "contact" }`.
Selector results posts the full session under `selector/sessions` with the
session tagged as `source_page: "selector"` on the backend mapping layer.

### Frontend observability
In `import.meta.env.DEV` only, `WorkflowForm` emits:
- `submit_started` — `{ kind }`
- `submit_success` — `{ kind, mode }`
- `submit_failed` — `{ kind, reason: "validation" | "network_or_backend" }`

No secrets, raw error bodies, or PII are logged. Production builds emit nothing.

### TEST vs PROD config policy
- TEST/STAGING is the default. `VITE_IOO_API_BASE_URL` is empty → submissions
  return `mode: "local-prototype"` and the success panel labels them
  "Captured (prototype)".
- PROD wiring (Supabase catalog + workflow proxy) is present but disabled by
  default. Enabling requires setting `VITE_IOO_API_BASE_URL` to a signed-off
  backend proxy that enforces manual-review semantics on every endpoint.
- If env/config is missing at runtime the UI surfaces a controlled error state
  (amber banner) — there is no silent failure path.

### Known limitations
- Working-distance and application-difficulty filters on `/lighting` remain UI-only.
- Selector heuristic is rule-based; engineer review remains mandatory.
- Inquiry persistence depends on the proxy at `VITE_IOO_API_BASE_URL` — empty
  in this preview, so submissions are captured locally only.

## Iteration v4 notes — visible interaction stabilization

Scope: deterministic, visibly testable behavior. No structural redesign.

### Contact form (`/contact` via `WorkflowForm`)
- Inline, field-level validation messages after blur or first submit attempt:
  - name → "Name is required."
  - work email → "Valid work email is required." (+ free-mail-domain block)
  - topic (select) → "Please select a topic."
  - message → "Please enter at least 20 characters."
- Invalid fields receive amber border + helper text and `aria-invalid`.
- Submit is blocked while validation errors exist (revalidated on submit).
- Submit lifecycle button text/state: `Send Message` → `Submitting…` (disabled, spinner) → success panel OR failure panel.
- Failure panel copy: "Submission failed. Please retry. If the issue persists, use Talk to an Engineer."
- Post-success behavior (chosen, deterministic): show success panel + "Send another inquiry" button that resets the form to idle.

### Selection Assistant (`/selector/results`)
- Result card container ALWAYS renders after navigation from Generate Candidates.
- 4 mandatory section headers always present, in order:
  1. Recommended lighting direction
  2. Why this recommendation fits
  3. Unknowns / risks to verify
  4. Next validation step
- Insufficient-input path renders the same 4 sections, marks each with an "Insufficient input" framing, and lists missing critical inputs in section 3.
- "Request engineer follow-up" CTA present in both sufficient and insufficient paths.

### Debug visibility (non-production)
- Hidden by default. Enable with `localStorage.setItem('ioo:debug','1')` or `?debug=1`.
- WorkflowForm debug panel shows: `submit_state` (idle/submitting/success/failure) and `validation` (untouched/valid/invalid + missing field names).
- Selector results debug panel shows: `selector_render`, `input_state` (sufficient/insufficient + missing list), `candidates` count, `submit_mode`.
- No secrets, no raw backend errors, no PII.

### TEST vs PROD config
- TEST/STAGING remains the default (workflow submits run in local-prototype mode unless `VITE_IOO_API_BASE_URL` is set).
- PROD remains disabled by default. Enabling requires explicit env configuration as described in the original "TEST vs PROD data configuration" section above.

### Acceptance checklist
Contact:
- [x] inline errors appear
- [x] submitting state visible
- [x] success panel visible
- [x] failure panel visible

Selector:
- [x] result card always renders after Generate Candidates
- [x] 4 required section headers always present
- [x] insufficient-input path renders structured output
- [x] follow-up CTA present

Config:
- [x] TEST/STAGING remains default
- [x] PROD remains disabled by default
