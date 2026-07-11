## IOO PRO — UI & Information Architecture Upgrade

Scope: front-end only. Keep TanStack routes, Supabase adapters, cart/review-list, checkout, and selector logic intact. No integration or payment changes.

### 1. Brand shell
- **Header (`src/components/site/Header.tsx`)**: enlarge wordmark to a proper IOO PRO lockup (navy chip "IOO", amber "PRO", "Industrial Optics Online" subline), taller header bar, add secondary nav row on desktop with Lighting / Cameras / Lenses / Controllers / Data Services / Selector / Knowledge / Partners. Keep Review List + AI Selector as secondary CTAs (not the loud primary).
- **Footer**: add small "Partner Plan" link; keep IOO-only language.
- **Design tokens (`src/styles.css`)**: confirm `--navy: #0B1F3A`, `--amber: #F5A400`; add `--surface-muted`, `--border-strong`; 4–8px radii; remove any decorative gradients on hero/section backgrounds.

### 2. Homepage (`src/routes/index.tsx`) — rebuild
Sections top-to-bottom:
1. **Hero (text-only, no image, no AI box)** — eyebrow "IOO / Industrial Optics Online", H1 "Your **PRO** partner for machine vision imaging." (PRO amber), supporting copy, primary CTA "Shop lighting categories" → `/products?illum=Bar`, secondary "Request engineering review" → `/quote`.
2. **Four capability cards**: Lighting, Cameras, Lenses, Data Services with the exact copy from the brief.
3. **Lighting collection grid** (image-rich): Bar / Ring / Backlight / Coaxial / Dome / Spot / Controllers — each linking into `/products` with the correct filter. Uses generated technical product-style imagery.
4. **AI Selector strip** — compact single-row promo, not a giant input.
5. **Knowledge / evidence band** — links to Knowledge Base, Selector, Data Services.
6. **Global Network** — collapsed `<details>` card, support-routing copy only, no response-time or dispatch promises.
7. **Industry Events** — moved to bottom as a small band.
8. Remove: End User/OEM card, map UI, partner homepage promo, MVP pricing, "guaranteed" language.

### 3. Product catalog (`src/routes/products.index.tsx`)
- Switch card grid to a **catalog row layout on desktop** (`md:grid-cols-1`), image left (square 160px), meta middle, actions right. Grid falls back to cards on mobile.
- Filters upgraded to multi-select checkboxes + search + chip clear: Shape, Geometry, Color/Wavelength, Voltage, Application, Size. New `FilterCheckboxGroup` replaces radio-only.
- Remove "$1,000.00 (MVP test pricing)" line entirely from public UI.
- Row card actions: View Details / Add to Review List / Request Quote.
- Keep Bar-category header, family cards, and Selection Assistant blocks.

### 4. Product detail (`src/routes/products.$slug.tsx`)
- Two-column layout: left media panel (placeholder image + gallery slots), right meta.
- Sections: title + public model, tag row, short technical summary, spec table, application notes, compatible controller/accessory note, Configure/model filter (existing), Documents (existing), CTA band ("Request Quote" / "Add to Review List"), safety footer.
- Remove MVP price, strip any exposed internal codes.

### 5. Cameras & Lenses reference catalogs (new)
- `src/routes/cameras.tsx` and `src/routes/lenses.tsx`: static reference catalog pages with a small curated set of example rows (data in `src/lib/referenceCatalog.ts`). Columns per brief. CTAs go to `/quote`. Header banner clearly states "Reference catalog — quote and review only".

### 6. Data Services (`src/routes/data-services.tsx`, new)
- Explains OK/NG examples, defect labels, dataset review path. CTA `/quote`.

### 7. AI Selector (`src/routes/selector.tsx`)
- Convert into a stepper (Application → Optical constraints → Camera/lens constraints → Output). Reuses existing submission logic; only UI refactor. Results page gains an "evidence checklist" block.

### 8. Review List (`src/routes/cart.tsx`)
- Rename all remaining "cart/checkout" surface language to Review List / Request Quote. Primary CTA becomes "Request Engineering Review" → `/quote?from=review-list`. Keep underlying store/routes; hide `/checkout` behind conditional entry (link removed from primary flows).

### 9. Partner Plan (`src/routes/partners.tsx`)
- Rewrite with professional tone: eligibility, up-to-20% referral commission, exclusions (self, staff, related entities), attribution/margin/paid/non-refunded rule, no MLM/passive-income language. Add `robots: noindex` in route `head()`.

### 10. Knowledge Base, About, Contact
- Light polish pass on copy + hierarchy. About page emphasizes engineering-review positioning. Contact stays minimal, no response-time promises.

### 11. Category imagery
- Generate 7 lighting category images (Bar, Ring, Backlight, Coaxial, Dome, Spot, Controllers) + 2 reference images (camera, lens) as clean product photography on white/light backgrounds. Stored under `src/assets/categories/`.

### 12. Safety filter
- Extend `sanitizeText`/`safeDescription` if needed; global sweep to strip any residual TMS / TMS-LITE / source / OEM / KRN references from public copy. Remove test pricing constants from rendered UI.

### File changelog (planned)
- edited: `src/components/site/Header.tsx`, `src/components/site/Footer.tsx`, `src/components/site/AddToCartButton.tsx`, `src/routes/index.tsx`, `src/routes/products.index.tsx`, `src/routes/products.$slug.tsx`, `src/routes/partners.tsx`, `src/routes/selector.tsx`, `src/routes/selector.results.tsx`, `src/routes/cart.tsx`, `src/routes/about.tsx`, `src/routes/contact.tsx`, `src/routes/resources.tsx`, `src/styles.css`
- new: `src/routes/cameras.tsx`, `src/routes/lenses.tsx`, `src/routes/data-services.tsx`, `src/lib/referenceCatalog.ts`, `src/components/site/CatalogRow.tsx`, `src/components/site/CategoryTile.tsx`, `src/components/site/FilterCheckboxGroup.tsx`, `src/assets/categories/*.jpg`

### Explicitly not touched
- Supabase client + adapters, checkout server functions, Stripe/PayPal wiring, Zoho, `src/lib/checkout.functions.ts`, `src/lib/cart.ts` store, `migrations/*`.

### Acceptance
- Homepage explains IOO offering in <10s without AI input box or hero product image.
- Catalog uses row layout + multi-select filters; no MVP pricing.
- Cameras/Lenses are visibly "reference / quote only".
- Partner Plan is professional, `noindex`, no MLM language.
- No public TMS / TMS-LITE / source / OEM references; no guaranteed stock/delivery/warranty/response promises.
