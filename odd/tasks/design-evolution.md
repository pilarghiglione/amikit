# design-evolution

## Objective
Evolve AmiKit's visual design and UX/UI to "The Art of Gifting" — a memorable, youthful, and lifestyle-oriented identity balancing Retro Pop (60%), Editorial Premium (30%), and Creative Scrapbook (10%), per the approved creative direction. Retain all existing domain logic, test suite, and admin panel untouched.

## Constraints
- Stack: Astro + React island.
- Domain logic & admin: Zero business logic changes. Keep all 213 vitest domain tests passing. Admin panel stays clean, utilitarian, and isolated from public pop styling.
- Public styling direction: 60% Retro Pop (saturated electric blue hero/footer, packaging-inspired stickers and badges), 30% Editorial Premium (warm paper surfaces `#FBFAF4` for catalog/details to prevent yellow-card fatigue, generous whitespace, varied card layouts), 10% Creative Scrapbook (polaroids with subtle tilts, tape/craft feel in hero and gallery).
- Responsiveness & a11y: Mobile-first (390px) and desktop (1280px). WCAG AA contrast compliance. `prefers-reduced-motion` respected.
- Git: Work-unit commits on `feat/amikit-demo`.

## Authorized scope
Files under `/home/quena/Documentos/amikit`: `src/styles/`, `src/components/`, `src/layouts/`, `src/pages/`, `DESIGN.md`. No remote operations.

## Tasks
- [x] T1 (done 2026-11-30; evidence: `npm test` 213/213 passed, `npm run build` ok across 15 routes; commit 3f6257a) System foundations: Tokens for breakpoints, z-index, paper surfaces in `tokens.css`; updated `DESIGN.md`; shared UI components (`Sticker`, `PriceLabel`, `AvailabilityBadge`, `WaveDivider`, `BrandHeader`, `BrandFooter`). Route: delegated writer.
- [x] T2 (done 2026-11-30; evidence: `npm test` 213/213 passed, `npm run build` 15 routes ok; commit a203a35) Home redesign: Editorial hero ("Menos elegir. Más compartir."), differentiated kit cards, personalization section, lifestyle gallery, wave transitions. Route: delegated writer.
- [x] T3 (done 2026-11-30; evidence: `npm test` 213/213 passed, `npm run build` 15 routes ok, selectors verified; commit 74f45ce) Catalog & kit detail redesign: Warm paper surfaces (`#FBFAF4`), differentiated layouts by kit size, clean typography hierarchy. Route: delegated writer.
- [x] T4 (done 2026-11-30; evidence: `npm test` 213/213 passed, `npm run build` 15 routes ok; commit f7db6c0) Builder UX: Illustrated SVG `GiftBoxPreview`, `BuilderProgress` step indicator, sticky mobile order bar, polished product selector. Route: delegated writer.
- [x] T5 (done 2026-11-30; evidence: `npm test` 213/213 passed, `npm run build` 15 routes ok, 30 WebP images converted; commit 340b9b5) Finishing & polish: WebP images with responsive `<picture>` fallback, reduced motion handling across polaroids/prints, WCAG AA contrast audit. Route: reviewer + documenter.
- [x] T6 (done 2026-11-30; evidence: `npm test` 213/213 passed, `npm run build` 15 routes ok; commit 78db43c) Order flow redesign: Align `/pedido` and `/pedido/confirmado` with 60/30/10 creative direction (warm paper surface `#FBFAF4`, `WaveDivider` transition, crisp white receipt card, modern form choices, celebratory confirmation layout). Route: delegated writer.

## Acceptance
- `npm test` remains 100% green (213/213).
- `npm run build` succeeds cleanly.
- Public visual identity feels cohesive, energetic, and gift-centric without generic e-commerce templates.

## Progress
- Created 2026-11-30. Engram mirror `odd/design-evolution/tasks`.
- 2026-11-30: T1 completed (tokens, DESIGN.md, 6 shared UI components, Base layout centralized).
- 2026-11-30: T2 completed (Home page redesign: editorial hero, warm paper kit cards, builder spotlight, scrapbook polaroid gallery).
- 2026-11-30: T3 completed (Catalog & kit detail redesign: warm paper surfaces, size jump pills, differentiated kit cards, 2-column detail page, stock script selectors preserved).
- 2026-11-30: T4 completed (Builder UX: SVG GiftBoxPreview, 3-stage BuilderProgress, sticky mobile order bar with safe-area support, polished product cards).
- 2026-11-30: T5 completed (30 WebP photographic assets converted, `<picture>` elements in KitPhoto/ProductCard/gallery, motion preferences respected, contrast verified).
- 2026-11-30: T6 completed (Order flow redesigned: warm paper surfaces, crisp white receipt card, modern form choice tiles with active feedback, celebratory confirmation layout with prominent WhatsApp CTA).

## Next step
Feature complete. All pages of the public site now share the 60/30/10 visual identity.

## Commits (branch feat/amikit-demo)
- T1: 3f6257a (feat(design): system tokens and shared UI components)
- T2: a203a35 (feat(home): redesign home page with 60/30/10 creative direction)
- T3: 74f45ce (feat(kits): redesign catalog and kit detail on warm paper surface)
- T4: f7db6c0 (feat(builder): gift box preview, progress indicator and responsive UX)
- T5: 340b9b5 (feat(assets): optimize photography with WebP picture sources and motion reset)
- T6: 78db43c (feat(order): redesign order flow and confirmation on warm paper surface)
