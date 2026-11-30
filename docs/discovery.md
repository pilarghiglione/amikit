# AmiKit — Discovery Notes

Status: discovery phase (no code, no project initialized). Last updated: 2026-11-29.

Legend: **Confirmed** = stated by the client side. **Proposal** = suggested, not yet accepted. **Assumption** = working guess to validate. **Pending** = decision still open. **Future** = out of scope for now.

## 1. Business summary

AmiKit sells closed, ready-to-gift kits (skincare, beauty, personal care, accessories) in Posadas, Misiones, Argentina. Sales happen through WhatsApp and Instagram (`@amikitmisiones`). Early stage (about 290 followers at time of review). The kit is the differentiator; the goal is not a generic e-commerce cart.

## 2. Confirmed requirements

- Sales channel: WhatsApp and Instagram. No cut-off day; same-day delivery may be skipped and scheduled instead.
- The team assembles the boxes. Products come from suppliers.
- Volume is low and variable.
- Payment: bank transfer or cash only. No installment plans. (The Instagram bio says "En cuotas"; the client says there are none. The site must not promise installments.)
- Delivery: Posadas only. Shipping cost is agreed via WhatsApp and is not computed by the site.
- The team loads the catalog and stock itself (preferably from a desktop computer). Day-to-day use (stock, orders) happens mostly on mobile.
- Administration is centralized in AmiKit. No supplier accounts.
- There are no product categories today.
- Products can have variants (for example lip balm: aloe, lavender, coconut). Stock is tracked per variant.
- Packaging (box, ribbon, card) is included in product prices; no separate packaging fee.

## 3. Current pre-designed kits (client-provided, date unknown, to be reconfirmed)

| Kit | Price (ARS) | Contents |
|---|---|---|
| Mini 1 | 15,000 | Hand cream, lip balm, face mask, makeup remover wipes |
| Mini 2 | 15,000 | Hand cream, solid repellent, solid shampoo, mouthwash |
| Medio 1 | 22,000 | Face mask, SPF 50 sunscreen, facial cleanser, makeup remover wipes |
| Medio 2 | 22,000 | Hand cream, solid repellent, solid shampoo, mouthwash x2, SPF 60 sunscreen |
| Premium (her) | 30,000 | Solid perfume (women), eyeshadow, eye highlighter, makeup set, makeup pads, face mask |
| Premium (him) | 30,000 | Men's perfume 35 ml, hand cream, SPF 60 sunscreen, lip balm, mouthwash x2 |

Seasonal kits (for example an advent calendar) also exist.

## 4. Business rules

1. **Two purchase paths.** Pre-designed kits (fixed price) and custom kits.
2. **Custom kit price = sum of the chosen products.** No box fee. No unit limit per box for now.
3. **One inventory.** Products exist once. Kits reference products; they never hold their own stock.
4. **Variants carry the stock.** Stock lives on the variant, not the product.
5. **Pre-designed kit recipe = product + quantity** (for example "Mouthwash x2"). Any variant may be used as long as stock exists. The team picks the concrete variant when assembling.
6. **Kit availability (calculated)**: a kit is available when, for each product in its recipe, the summed stock of its variants covers the required quantity.
7. **Available stock = physical stock − reserved stock.**
8. **Stock is reserved when the administrator confirms the order**, not when the customer submits it. The admin validates each order first.
9. **Price freeze**: an order keeps the prices it was confirmed with.
10. **Product used as a base**: a pre-designed kit offers "use as base to build mine", which copies its products into the builder. The price then becomes the sum of products and must be shown clearly as recalculated.

## 5. Order flow

Customer: picks a kit or builds one → fills in name, pickup or delivery, address (if delivery), dedication (optional), payment method → WhatsApp opens with a summary and an order code.
System: stores the order as **Pending** with a code. Does not reserve stock.
Admin: sees the pending order in the panel and in WhatsApp → validates.

States: `Pending` → `Confirmed` (stock reserved, variants assigned) → `Assembled` → `Delivered`. `Cancelled` is possible before delivery; cancelling after confirmation releases the reserved stock.

Confirmed decision: the order appears in the admin panel automatically when the customer submits it. Consequence for the MVP: the public site must be able to create orders without an account, with insert-only permissions, server-side validation, and anti-spam protection. Not needed for the demo.

Known risk: between submission and validation, another order may take the same product. Accepted at this volume; the manual validation covers it. A temporary reservation can be added later.

## 6. Data model sketch (proposal)

- `Product` (name, description, optional category, active)
- `Variant` (product, label, photo, stock, price)
- `KitTemplate` (name, size, price, active, season)
- `KitTemplateItem` (kit, product, quantity)
- `Order` (code, status, customer name, fulfillment type, address, dedication, payment method, total)
- `OrderItem` (order, product, chosen variant after assignment, quantity, unit price at confirmation)
- `StockMovement` (variant, delta, reason, order, timestamp) for history
- Box size gets an optional `maxUnits`, empty for now, so a limit can be switched on later without redesign.

## 7. Demo scope (agreed)

- Public site, mobile-first: home, pre-designed kit catalog, kit detail, free kit builder with live total, order summary with the five fields and a prepared WhatsApp message, confirmation.
- Flows: pre-designed kit, custom kit, returning customer (draft kept on the device without registration), and the "use as base" shortcut.
- Admin: catalog loading (desktop view); stock and orders (mobile view).
- Data: JSON files and `localStorage`. Data layer separated from business logic so it can be replaced by a real backend.
- Sample products that are not confirmed by the client are labeled as examples.

## 8. Brand notes

- Primary colors per manual: deep blue `#3E3B6A`, bright lime `#C0E64C`. **The real blue used on Instagram and the manual cover is a much more saturated electric blue than `#3E3B6A`. Confirm the exact value with the client.**
- The brand manual image appears AI-generated (garbled text); use it for direction only.
- Typography: logo in AmiKit Script Custom (SVG logo still needed), headings in Montserrat, body in Lato.
- Recognizable elements: yellow boxes, blue and white wave pattern on packaging, film-style photography, lime logo on blue.
- UX/UI work will use Impeccable (Paul Bakaus' frontend design skills). Not installed yet; look up its official install instructions when the design phase starts.

## 9. Technology research (as of 2026-11-29)

Source: official documentation pages fetched during this session. Items marked unverified were not confirmed.

- **Leading option (proposal): Astro + React island for the builder + Supabase (Postgres) + Cloudflare (Workers static assets, R2 for images).** Estimated $0/month on free tiers; Supabase Pro is $25/month.
- Supabase Free: 500 MB database, 1 GB storage, 5 GB egress, 50k monthly active users. Projects are paused after one week of inactivity, and free backups cannot be downloaded.
- **Unverified: whether Supabase's Free plan allows commercial/production use.** Neither its pricing page nor its terms states it. Must be resolved before production.
- Cloudflare terms do not restrict free plans to non-commercial use. Processing card data on a free-plan property is prohibited, which does not affect WhatsApp ordering or Mercado Pago's hosted checkout.
- Cloudflare recommends Workers over Pages for new projects.
- Next.js on Cloudflare (OpenNext) works, but the free Worker size cap (3 MiB compressed) makes it more fragile; no benefit for this scope.
- Vite SPA has weaker SEO. Cloudflare-only (Workers + D1 + R2) has no pause risk but couples to Cloudflare's SQLite and requires hand-built admin auth.
- Tiendanube / Shopify: probably cannot offer a free-form kit builder without custom code (unverified).
- Mercado Pago, if ever added, needs a server component (payment preference and webhooks). Not needed now.
- Open items: Cloudflare Access free allowance, D1 backup retention, Tiendanube/Shopify bundle features, Supabase Edge Function quotas.

## 10. Pending decisions

- Final stack (not blocking the demo).
- Exact brand blue and logo source file.
- Resolved: the catalog has fewer than 30 distinct products today. Decision: flat grid with a search box and pagination in the builder, as a safeguard for growth. Pagination only appears when the product count exceeds the page size. Optional category field stays empty for now.
- Whether the customer may optionally choose a variant, or the team always decides when assembling.
- Optional preferred delivery date field in the order form.
- Backups and the Supabase free-plan inactivity pause if Supabase is chosen.

## 11. Future (out of scope for now)

- Mercado Pago checkout and webhooks.
- Budget-based kit builder, occasion-based kits, recommendations, promotions.
- Supplier accounts and purchase management.
- Categories and filters (data model already allows it).
- Temporary stock reservation for pending orders.
- Maximum units per box.
