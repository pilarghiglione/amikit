# amikit-demo

## Objective
Build the AmiKit demo site (public + admin) per `docs/discovery.md` section 7 and `PRODUCT.md`. Local only; no deploy, no backend.

## Constraints
- Stack: Astro + React island for builder/admin interactivity. Data: JSON seed + `localStorage` behind a replaceable repository interface.
- Strict TDD for domain logic. Runner: `vitest` (to be installed in T1). Source: orchestrator config (Strict TDD Mode enabled).
- Artifacts in English; UI copy in neutral Argentine Spanish (the site's audience). Never promise installments, online payment, or computed shipping.
- Unconfirmed products are labeled as examples. Kit recipes/prices from `asset/` are client-provided.
- Visual world: pinned by brand (see PRODUCT.md Brand Commitments). Surface brief holds the direction contract.
- Git: repository initialized; work-unit commits on feat/amikit-demo.
- ~400 changed lines per task is a planning heuristic only.

## Authorized scope
Local file creation under `/home/quena/Documentos/amikit` (src, public, tests, config). No remote operations.

## Tasks
- [x] T1 (done 2026-11-30; evidence: `npm test` 68/68 passed, `npm run build` ok, re-run by parent; commit 80211aa) Scaffold + foundation: Astro+React+vitest, tokens/fonts, base layout, assets pipeline, domain (TDD: kit availability, pricing, price freeze, order code, reserve/release stock, WhatsApp message) + repository (JSON seed + localStorage). Route: delegated writer.
- [x] T2 (done 2026-11-30; writer reported npm test 78/78, build 8 pages, screenshots 390/1280; parent spot-check at T3 start; commit see log) Public pages: home, kit catalog, kit detail (+ "use as base" link). Route: delegated writer.
- [x] T3 (done 2026-11-30; writer reported npm test 114/114, build 9 pages, browser-driven at 390/1280; commit see log) Builder island: product grid, search, pagination (only when > page size), variants display, live total, base recalculation notice. Route: delegated writer.
- [x] T4 (done 2026-11-30; writer reported npm test 155/155, build 11 pages, browser-driven; WHATSAPP_PHONE in src/config.ts is a PLACEHOLDER; commit see log) Order flow: summary form (5 fields), draft kept on device, WhatsApp deep link with order code, confirmation page, order stored as Pending. Route: delegated writer.
- [x] T5 (done 2026-11-30; npm test 213/213, build 15 pages, browser e2e; commit see log) Admin: catalog loading (desktop), stock + orders (mobile), confirm (reserve + assign variants), assemble, deliver, cancel (release). Route: delegated writer.
- [x] T6 (done 2026-11-30; finish review: recapture -> fix (8 fixes) -> verdict ship at fix scope; DESIGN.md + .impeccable/design.json written; open: sold-out card state and admin 1280 detail/stock not captured; `seed: none (pinned)` disclosed) Finish: viewport captures, finish review, fixes, DESIGN.md. Route: reviewer + documenter.

## Acceptance
- `npm test` green; `npm run build` green.
- All flows work end to end in the browser: pre-designed kit, custom kit, returning customer draft, use-as-base, admin confirm/assemble/deliver/cancel.
- Mobile-first at 390px and desktop at 1280px with no overflow.

## Progress
- Created 2026-11-30. Engram mirror `odd/amikit-demo/tasks`: mirrored via `engram save` CLI (MCP tools registered after this session started)..

## Next step
Done. Remaining product decisions: real WhatsApp number, SVG logo, confirmed brand blue, real catalog.

## Commits (branch feat/amikit-demo)
- T1 80211aa, T2 ea7f958, T3 2744d08, T4 a0c571d, T5 63058e8; scaffold/docs 4f1c27d on main. Intermediate commits may not build alone (shared index exports); HEAD builds.
