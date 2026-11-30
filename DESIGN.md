---
name: AmiKit
description: Ready-to-gift kits sold from an electric-blue table with a yellow gift box on it; a loud public site and a quiet white admin.
colors:
  electric-blue: "#1f3fbf"
  electric-blue-deep: "#1a35a0"
  electric-blue-soft: "#4a67d9"
  brand-ink: "#3e3b6a"
  ink-deep: "#1b1a3a"
  lime: "#c0e64c"
  lime-pressed: "#a9d02f"
  box-yellow: "#f5d90a"
  box-yellow-shade: "#d9bd00"
  table-red: "#e8482c"
  paper-white: "#ffffff"
  paper-warm: "#fbfaf4"
  paper-warm-shade: "#f4f0e4"
  paper-border: "#ede7d5"
  mist-blue: "#e7ebf8"
  mist-50: "#f4f6fd"
  mist-100: "#e7ebf8"
  mist-200: "#d3daf1"
  mist-300: "#b4bedf"
  slate-500: "#6f79a8"
  slate-700: "#3b4170"
  night-900: "#15173a"
  danger: "#b3261e"
breakpoints:
  sm: "30rem"
  md: "48rem"
  lg: "64rem"
  xl: "80rem"
zIndex:
  base: 1
  raised: 10
  dropdown: 20
  sticky: 30
  header: 40
  modal: 50
  toast: 60
typography:
  display:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.6rem + 4.4vw, 5rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 2.8vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.4vw, 2rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Lato, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.4
  wordmark:
    fontFamily: "Caveat, cursive"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1
rounded:
  sm: "0.5rem"
  md: "1rem"
  lg: "1.75rem"
  pill: "999px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.5rem"
  "6": "2rem"
  "7": "3rem"
  "8": "4.5rem"
  "9": "6rem"
  container: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink-deep}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.5rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.lime-pressed}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.mist-50}"
    rounded: "{rounded.pill}"
    padding: "0.75rem 1.5rem"
    height: "3rem"
  price-label:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink-deep}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.75rem"
  kit-box:
    backgroundColor: "{colors.box-yellow}"
    textColor: "{colors.ink-deep}"
    rounded: "{rounded.lg}"
    padding: "1.5rem 1rem"
  size-price-pill:
    backgroundColor: "{colors.ink-deep}"
    textColor: "{colors.lime}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 1rem"
  admin-button:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.night-900}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  admin-button-primary:
    backgroundColor: "{colors.electric-blue}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  admin-button-primary-hover:
    backgroundColor: "{colors.electric-blue-deep}"
  admin-input:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.night-900}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.75rem"
    height: "2.75rem"
  admin-chip:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.night-900}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 1rem"
    height: "2.75rem"
  admin-chip-selected:
    backgroundColor: "{colors.electric-blue}"
    textColor: "{colors.paper-white}"
  admin-card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.night-900}"
    rounded: "{rounded.sm}"
---

# Design System: AmiKit

## Overview

**Creative North Star: "The Box on the Blue Table" & "The Art of Gifting"**

The public site is the gift box. A saturated electric-blue ground carries everything; lime marks every action and the wordmark; yellow surfaces are the boxes that hold products and prices; a red-orange and deep-blue split is the table the box sits on. The result is a sticker-and-packaging world: rounded, bright, slightly playful, and unmistakably not a white grid of product cards with a cart icon.

### The 60/30/10 Creative Direction

The visual evolution balances three complementary aesthetics:
- **60% Retro Pop:** Saturated electric-blue ground, high-energy lime action buttons, warm yellow product packaging boxes, and bold sticker labels. This preserves AmiKit's signature brand presence and energetic personality.
- **30% Editorial Premium:** Warm paper surfaces (`#FBFAF4`, `--paper-warm`) as the primary ground for catalog browsing, kit details, and long-form reading. This introduces breathing room, elevates gift storytelling, and avoids yellow-card visual fatigue.
- **10% Creative Scrapbook:** Playful packaging touches: subtle photo tilts (-2° to 1.5°), sticker overlays with tactile shadows, wave dividers separating ground shifts, and craft-like details evoking a care package made by hand.

The admin is the same brand in a different register. Same tokens, same radius scale, same fonts, but on white, dense, and nearly monochrome: blue is the only accent, and the loud lime/yellow world is left at the door. The two registers share one palette; they differ in how much of it they spend.

Photography is film-grain product and kit prints, framed as slightly tilted polaroid-edged cards. A blue-and-white wave stripe (from the packaging) and wave dividers are the recurring bands and transitions.

**Key Characteristics:**
- Blue ground, lime action, yellow product surface; ink-deep (not black) for text on yellow and lime.
- Warm paper (`#FBFAF4`) for catalog and reading sections to preserve readability and editorial elegance.
- Pill buttons and labels; large soft radii on boxes (28px); admin drops to 8px.
- Soft blurred shadows tinted with ink, used as lift under stickers and boxes.
- Wave stripe and SVG wave dividers separating sections cleanly.
- Prices are always a label (lime pill, or ink pill with lime text on yellow).

## Colors

A saturated primary blue with a single lime action color, a warm yellow for product surfaces, warm paper for editorial reading, and blue-tinted neutrals.

### Primary
- **Electric Blue** (#1f3fbf): page ground on the public site, `theme-color`, and the admin's single accent (primary button, current tab, focus ring, order code). Working value copied from the Instagram blue; **pending client confirmation**.
- **Pressed Blue** (#1a35a0): admin primary hover, the blue half of the hero table and kit-photo split, link-ish blue text on light tints.
- **Soft Blue** (#4a67d9): defined as a lighter step; not yet used in shipped components.

### Secondary
- **Lime** (#c0e64c): primary buttons, the wordmark, price labels, selection highlight, scrollbar thumb, notice borders. The color of "do this".
- **Lime Pressed** (#a9d02f): primary button hover.

### Tertiary
- **Box Yellow** (#f5d90a): surfaces that hold products: kit entries, price board, builder cards, order summary, focus ring on blue. Darker shade #d9bd00 appears only in the kit illustration.
- **Table Red** (#e8482c): the table behind the box (hero split, kit-photo placeholder) and the "Sin stock" sticker.

### Neutral & Editorial Surfaces
- **Warm Paper** (#fbfaf4, `--paper-warm`): primary surface for catalog browsing, kit details, and reading sections to prevent yellow-card fatigue.
- **Warm Paper Shade** (#f4f0e4, `--paper-warm-shade`): slightly recessed surface or secondary card background on warm paper.
- **Warm Paper Border** (#ede7d5, `--paper-border`): subtle dividing lines and borders on warm surfaces.
- **Mist Blue** (#e7ebf8, `--mist-blue`): soft cool blue neutral.
- **Brand Ink** (#3e3b6a): the manual's muted blue, kept for secondary ink fills (builder bars, hover states), never as ground.
- **Ink Deep** (#1b1a3a): text on lime and yellow, footer ground, scrollbar track, shadow tint.
- **Mist 50 to 300** (#f4f6fd, #e7ebf8, #d3daf1, #b4bedf): text on blue, admin surfaces, hairlines, input borders.
- **Slate 500 / 700** (#6f79a8, #3b4170): placeholder and secondary text on white.
- **Night 900** (#15173a): body text on white (admin).
- **Danger** (#b3261e): errors and destructive actions, admin only.

### Named Rules
**The Lime Means Act Rule.** Lime is reserved for actions, prices, and the wordmark. It never fills a panel or decorates.
**The Box Surface Rule.** Product and price content sits on box yellow with ink-deep text; it never sits directly on the blue ground as body copy.
**The Warm Paper Surface Rule.** Catalog browsing and editorial reading sections sit on warm paper (`#FBFAF4`) surfaces with high-contrast ink text to prevent yellow-card fatigue, keeping yellow reserved for signature product boxes and high-emphasis callouts.
**The Quiet Admin Rule.** In the admin, blue is the only chromatic accent. Status colors (yellow, lime, green, red tints) appear only as small badges and row washes.

## Typography

**Display / Headings:** Montserrat 800 (system-ui fallback)
**Body:** Lato 400 / 700
**Wordmark:** Caveat 700, placeholder only

**Character:** a heavy geometric headline over a friendly humanist body, per the brand manual. Headings are tight (-0.02em, 1.08) and balanced; body is relaxed (1.55) with a 68ch measure.

### Hierarchy
- **Display** (800, clamp 2.5 to 5rem, 1.08): home h1 only.
- **Headline** (800, clamp 2 to 3.25rem): section h2, price-board size names.
- **Title** (800, clamp 1.5 to 2rem): h3, card and step titles.
- **Body** (400, 17px, 1.55): all running copy; 15px (0.9375rem) for nav, footer, admin base.
- **Label** (700, 13px): hints, badges, admin tab labels. Sentence case; no uppercase tracking is used anywhere.
- **Admin headings** (Lato 700, 24/20/17px, 1.2, no tracking): the admin swaps Montserrat headings for bold Lato; Montserrat survives only on the admin brand and order codes.

### Named Rules
**The Tabular Price Rule.** Prices, quantities, and totals use tabular numerals (`.num`, tables).
**The Placeholder Script Rule.** The Caveat wordmark stands in for the AmiKit Script SVG logo (`data-todo="real-svg-logo"`). Do not extend script type to headings, sections, or labels; replace it when the SVG arrives.

## Layout & Breakpoints

Mobile-first, 390px as the design width. Content sits in a 72rem container with a 16px gutter (32px from 48rem). Spacing is a 4px-based scale (0.25 to 6rem); sections breathe at 4.5rem. Home is a builder-first Persuade spine: hero (box on the table plus two stacked actions), sizes as a price board, how-it-works steps, facts, a film-strip of prints, closing call to action. At 48rem the hero splits 50/50 with the box on the right; the builder goes two-pane at 64rem. The builder's box summary is a fixed ink bar with a lime action on mobile and a yellow box panel on desktop.

The admin uses an 80rem container: a fixed bottom tab bar and stacked cards under 48rem; a top bar and row grids above it. Touch targets are at least 44px (2.75rem) in both registers.

### Breakpoint Scale
- `--bp-sm: 30rem` (480px): Mobile landscape / small tablets.
- `--bp-md: 48rem` (768px): Tablet portrait, grid splits, desktop header nav.
- `--bp-lg: 64rem` (1024px): Desktop 2-pane builder and multi-column catalog grids.
- `--bp-xl: 80rem` (1280px): Large desktop / wide container layouts.

### Z-Index Scale
- `--z-base: 1`: In-flow elevated elements.
- `--z-raised: 10`: Overlays, sticker badges, relative tags.
- `--z-dropdown: 20`: Dropdowns, popovers, select menus.
- `--z-sticky: 30`: Sticky table headers, mobile checkout bar.
- `--z-header: 40`: Site navigation bar (`BrandHeader`).
- `--z-modal: 50`: Dialogs and dialog backdrops.
- `--z-toast: 60`: Floating notifications and toasts.

## Elevation & Depth

Hybrid: color layering first, soft shadow as sticker lift. Boxes, stickers, and primary buttons carry an ink-tinted blur shadow; everything else is flat. The admin is flat with hairlines (1px mist-200); its only shadow is under dialogs.

### Shadow Vocabulary
- **Sticker small** (`0 2px 6px rgb(27 26 58 / 0.18)`): pressed buttons, small tags, builder cards, stickers.
- **Box medium** (`0 8px 20px rgb(27 26 58 / 0.24), 0 2px 4px rgb(27 26 58 / 0.14)`): yellow boxes, primary buttons, lime sticker, tilted prints, admin dialogs.
- **Bottom bar** (`0 -8px 20px rgb(27 26 58 / 0.35)`): the mobile builder bar, one-off.

### Named Rules
**The Ink Shadow Rule.** Shadows are tinted ink-deep, never neutral black, and always soft-blurred.

## Shapes

Sticker-like: 8px (admin controls, cards, inputs), 16px (notices, dialogs), 28px (yellow boxes, hero table), pills for buttons, labels, chips and badges, circles for steppers and the round sticker. Photos are framed as polaroid prints: near-square corners (4px), a warm off-white border, and a small tilt (about -2deg to 1.5deg alternating, 8 to 10deg on stickers). The wave stripe is a 64x32 repeating SVG in white at 100/75/50% opacity.

## Shared UI Component Library (`src/components/ui/`)

A shared set of Astro UI components encapsulates the packaging and editorial visual system:

### 1. `Sticker.astro`
- **Location:** `src/components/ui/Sticker.astro`
- **Props:** `{ variant?: 'lime' | 'yellow' | 'red' | 'ink', tilt?: number, class?: string }`
- **Description:** A playful sticker component with subtle rotation tilt, bold typography, border/shadow styling matching the packaging aesthetic. Supports `prefers-reduced-motion`.

### 2. `PriceLabel.astro`
- **Location:** `src/components/ui/PriceLabel.astro`
- **Props:** `{ price: number | string, prefix?: string, size?: 'sm' | 'md' | 'lg', variant?: 'lime' | 'yellow' | 'ink', class?: string }`
- **Description:** Accessible, formatted price pill using `formatARS` for numbers. High-contrast pill shape with tabular numerals.

### 3. `AvailabilityBadge.astro`
- **Location:** `src/components/ui/AvailabilityBadge.astro`
- **Props:** `{ status: 'ready' | 'made_to_order' | 'out_of_stock', class?: string }`
- **Description:** Stock availability status badge with an accessible colored indicator dot and clear textual status ('Disponible', 'A pedido', 'Sin stock').

### 4. `WaveDivider.astro`
- **Location:** `src/components/ui/WaveDivider.astro`
- **Props:** `{ flip?: boolean, fill?: string, class?: string }`
- **Description:** Full-width responsive SVG wave element to smoothly separate color bands (e.g., electric blue to warm paper).

### 5. `BrandHeader.astro`
- **Location:** `src/components/ui/BrandHeader.astro`
- **Props:** `{ currentPath?: string, class?: string }`
- **Description:** Centralized semantic `<header class="site-header">` featuring the AmiKit wordmark, primary navigation links (Kits, Armá tu kit), Instagram link, and a keyboard skip-link targeting `#contenido`.

### 6. `BrandFooter.astro`
- **Location:** `src/components/ui/BrandFooter.astro`
- **Props:** `{ class?: string }`
- **Description:** Centralized semantic `<footer class="site-footer">` with packaging wave stripe, AmiKit brand statement, Posadas local delivery notice, payment terms, and navigation links.

## Core Components

### Buttons
- **Shape:** full pill (999px), min height 48px, Montserrat 800, 2px transparent border.
- **Primary:** lime on ink-deep text with box-medium shadow; hover darkens to lime-pressed and lifts 2px; active drops the lift and shadow to small.
- **Outline:** transparent, mist-50 text and border; hover adds a 14% white wash.
- **Ink variants** (`btn-ink`, `btn-ink-outline`): used on the lime/yellow closing band where lime would vanish.
- **Disabled:** 50% opacity, no lift.
- **Admin button:** 8px radius, 44px, white with a mist-300 border; primary is solid electric blue with white text; danger is red outline, `danger-solid` is filled.

### Price label
Lime pill with ink-deep Montserrat 800 on blue. On yellow boxes it inverts to an ink-deep pill with lime text (`size-price`). Also available through the shared `PriceLabel.astro` component.

### Kit entry (signature)
A yellow box (28px radius, box-medium shadow) holding a tilted polaroid print, the kit name, price, availability badge, a recipe list, and a lime "Pedir este kit" action plus a text link. Out of stock shows a round red-orange "Sin stock" sticker and disables the action.

### Hero table
A 118-degree split of table-red and pressed blue in a 28px radius frame, holding one tilted open-box print with a round lime sticker. Entry animation is a short drop; it is removed under reduced motion.

### Inputs and chips (admin)
- Fields: 44px, 8px radius, mist-300 border (slate-500 on hover), white fill; invalid shows a red border and a faint red wash with a red error line below.
- Chips are pills; pressed state flips to solid blue with white text.
- Badges are small pills tinted per order state (Pending yellow, Confirmed mist/blue, Assembled lime tint, Delivered green tint, Cancelled red tint).

### Navigation
Public: blue header with a lime script wordmark, a bold "Kits" link, a lime "Armá tu kit" pill, and an Instagram glyph (inline SVG). Footer: ink-deep ground closed from above by the wave stripe, lime bold links. Admin: three icon-over-label tabs (Pedidos, Stock, Catálogo), bottom-fixed on mobile; the current tab is a mist-100 tile with blue text.

### Focus
Public: 3px box-yellow outline, 3px offset (ink-deep on yellow surfaces). Admin: 3px electric-blue outline, 2px offset.

### Motion
Single easing `cubic-bezier(0.16, 1, 0.3, 1)`, 220ms on the public site, 150ms in the admin; only transform, shadow, and background colour animate. All motion collapses under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** keep the public ground electric blue and spend lime only on actions, prices, and the wordmark.
- **Do** use warm paper (`#FBFAF4`) for catalog and reading sections to provide relief from pure saturated ground.
- **Do** put products and prices on box-yellow surfaces with ink-deep text and a 28px radius.
- **Do** use the wave stripe and wave dividers as transitions between colored sections and the ink footer.
- **Do** keep the admin white, dense, 8px-radius, with blue as its only accent.
- **Do** label unconfirmed sample products "Ejemplo" and keep the "Sin stock" sticker on unavailable kits.
- **Do** keep every interactive target at least 44px and give it a visible focus ring in the register's own color.

### Don't:
- **Don't** drift to a generic white product grid with a cart icon on the public site.
- **Don't** use the muted #3e3b6a as a ground; it is ink only.
- **Don't** use lime as a fill for panels or backgrounds.
- **Don't** extend the Caveat script face beyond the placeholder wordmark.
- **Don't** promise installments or compute shipping anywhere in the UI.
- **Don't** bring the yellow, lime, or red surfaces into the admin outside small status badges.

## Provisional and known drift (not part of the system)

- **Blue #1f3fbf** is a working value pending client confirmation; change `--blue` in `tokens.css` and the `theme-color` meta together.
- **Wordmark** is a Caveat placeholder until the AmiKit Script SVG arrives.
- **Off-token literals** in the build, not promoted to tokens: `#1f8a3a` (availability dot), `#5b648f` (builder muted text), and admin status tints (`#fff3b0`, `#e6f4b8`, `#dcf1dc`, `#fbdedb`, `#fdecea`, `#fffbe0`).
