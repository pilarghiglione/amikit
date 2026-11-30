# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro with a React island for the kit builder (user-confirmed). Backend and hosting are still open: discovery leans toward Supabase (Postgres) plus Cloudflare (Workers static assets, R2 for images), not decided. The demo uses JSON files and `localStorage`, with the data layer separated from business logic so a real backend can replace it.

## Users

- **Customers**: gift buyers in Posadas, Misiones, Argentina, reaching AmiKit through Instagram (`@amikitmisiones`) and WhatsApp. They mostly arrive on mobile and want a ready-to-gift box, either a pre-designed kit or one they compose themselves.
- **AmiKit team (admin)**: the people who load the catalog and stock (preferably from a desktop computer), validate orders, assemble boxes, and deliver. Day-to-day work (stock, orders) happens mostly on mobile. Administration is centralized; there are no supplier accounts.

## Product Purpose

AmiKit sells closed, ready-to-gift kits (skincare, beauty, personal care, accessories). The site lets a customer pick a pre-designed kit or build a custom one with a live total, then hands the order to WhatsApp with a summary and an order code. The kit is the differentiator; this is not a generic e-commerce cart. Success: low-friction kit orders that the team can validate and fulfil without stock mistakes. Early stage, low and variable volume (about 290 Instagram followers at time of discovery).

## Positioning

A kit builder and curated gift boxes, not a product catalog with a cart. Packaging (box, ribbon, card) is included in product prices, and the custom kit price is simply the sum of the chosen products.

## Operating Context

- Orders are confirmed over WhatsApp; the site does not charge. Payment is bank transfer or cash only, with no installment plans.
- Delivery or pickup in Posadas only. Shipping cost is agreed via WhatsApp and never computed by the site.
- The team assembles the boxes; products come from suppliers. No cut-off day, and same-day delivery may be skipped and scheduled instead.
- Order states: `Pending` -> `Confirmed` (stock reserved, variants assigned) -> `Assembled` -> `Delivered`. `Cancelled` is possible before delivery and releases reserved stock.
- The customer submits an order without an account; it is stored as `Pending` and appears in the admin panel. Stock is reserved only when the admin confirms it.

## Capabilities and Constraints

- Two purchase paths: pre-designed kits (fixed price) and custom kits (price = sum of products, no box fee, no unit limit yet).
- One inventory. Products exist once; kits reference products and never hold stock. Stock lives on variants (for example lip balm: aloe, lavender, coconut).
- A pre-designed kit recipe is product + quantity. Any variant may fill it while stock exists; the team picks the concrete variant when assembling. A kit is available when, for each recipe product, the summed variant stock covers the quantity.
- Available stock = physical stock - reserved stock. Orders keep the prices they were confirmed with.
- "Use as base" copies a pre-designed kit into the builder; the price is then recalculated and must be shown clearly as such.
- Builder catalog: under 30 distinct products today. Flat grid with a search box; pagination appears only when the count exceeds the page size. No categories today.
- Order form fields: name, pickup or delivery, address (if delivery), optional dedication, payment method.
- Demo scope: public site (home, kit catalog, kit detail, builder with live total, order summary with prepared WhatsApp message, confirmation), returning-customer draft kept on the device, admin catalog loading (desktop) and stock/orders (mobile).
- The site must never promise installments, even though the Instagram bio says "En cuotas".
- Open or undecided: final stack and backend, exact brand blue and logo source file, whether customers may choose a variant (or the team always decides), optional preferred delivery date, and Supabase free-plan commercial use and inactivity pause.
- Out of scope for now: Mercado Pago checkout, budget- or occasion-based builders, promotions, supplier accounts, categories and filters, temporary stock reservation, maximum units per box.

## Brand Commitments

- Name: AmiKit. Logo in AmiKit Script Custom (SVG source still needed).
- Colors per the brand manual: deep blue `#3E3B6A` and bright lime `#C0E64C`. The blue actually used on Instagram and the manual cover is a more saturated electric blue; the exact value is unconfirmed with the client.
- Typography per the brand manual: Montserrat for headings, Lato for body.
- Recognizable elements: yellow boxes, blue and white wave pattern on packaging, film-style photography, lime logo on blue.
- The brand manual image appears AI-generated (garbled text); use it for direction only.
- Sample products not confirmed by the client must be labeled as examples.

## Evidence on Hand

- `docs/discovery.md`: confirmed requirements, business rules, order flow, data model sketch, demo scope.
- `asset/`: Instagram profile screenshot, WhatsApp images (product and kit photos), `precio1.jpeg` and `precio2.jpeg` price references.
- Six pre-designed kits with prices (Mini 1 and 2 at ARS 15,000; Medio 1 and 2 at ARS 22,000; Premium her and him at ARS 30,000), client-provided, date unknown, to be reconfirmed. Seasonal kits (for example an advent calendar) also exist.
- Absent: testimonials, customer counts, confirmed product catalog and stock, final logo file, shipping prices. Do not fabricate them.

## Product Principles

1. The kit is the product: every screen serves composing or choosing a gift box, not browsing a shop.
2. WhatsApp is the close: the site prepares the order, the team and customer finish it there. Never imply online payment, computed shipping, or installments.
3. Mobile first for customers and for the team's daily stock and order work; catalog loading is the one desktop-first task.
4. Truthful stock and prices: availability is derived from variant stock, recalculated prices are labeled, and unconfirmed sample data is marked as examples.
5. Built to grow: the data layer stays replaceable and optional fields (categories, unit limits) stay ready but off.
