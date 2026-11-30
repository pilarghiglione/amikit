import type { KitTemplate, KitTemplateItem, Money, Product } from './types';

/** Display order of the known box sizes; unknown sizes go last. */
const SIZE_ORDER = ['Mini', 'Medio', 'Premium'];

function sizeRank(size: string): number {
  const index = SIZE_ORDER.indexOf(size);
  return index === -1 ? SIZE_ORDER.length : index;
}

export interface SortOptions {
  activeOnly?: boolean;
}

/** Stable sort by box size (Mini, Medio, Premium, others). Returns a new array. */
export function sortKitsBySize(kits: KitTemplate[], options: SortOptions = {}): KitTemplate[] {
  const pool = options.activeOnly ? kits.filter((k) => k.active) : [...kits];
  return pool
    .map((kit, index) => ({ kit, index }))
    .sort((a, b) => sizeRank(a.kit.size) - sizeRank(b.kit.size) || a.index - b.index)
    .map(({ kit }) => kit);
}

export interface KitSizeGroup {
  size: string;
  kits: KitTemplate[];
}

/** Groups kits by size, in display order. Sizes without kits are omitted. */
export function groupKitsBySize(kits: KitTemplate[], options: SortOptions = {}): KitSizeGroup[] {
  const groups: KitSizeGroup[] = [];
  for (const kit of sortKitsBySize(kits, options)) {
    const last = groups[groups.length - 1];
    if (last && last.size === kit.size) last.kits.push(kit);
    else groups.push({ size: kit.size, kits: [kit] });
  }
  return groups;
}

/** Lowest kit price per size, in display order. */
export function startingPriceBySize(
  kits: KitTemplate[],
  options: SortOptions = {},
): { size: string; price: Money }[] {
  return groupKitsBySize(kits, options).map((group) => ({
    size: group.size,
    price: Math.min(...group.kits.map((k) => k.price)),
  }));
}

/** The kit's own photo, or null so the page can show the "Foto próximamente" placeholder. */
export function kitPhoto(kit: KitTemplate): string | null {
  const photo = kit.photo?.trim();
  return photo ? photo : null;
}

export interface RecipeLine {
  productId: string;
  name: string;
  quantity: number;
}

/** Product names and quantities of one kit's recipe. Unknown products are skipped. */
export function kitRecipe(
  kitId: string,
  items: KitTemplateItem[],
  products: Product[],
): RecipeLine[] {
  const byId = new Map(products.map((p) => [p.id, p]));
  const lines: RecipeLine[] = [];
  for (const item of items) {
    if (item.kitId !== kitId) continue;
    const product = byId.get(item.productId);
    if (product) lines.push({ productId: product.id, name: product.name, quantity: item.quantity });
  }
  return lines;
}

/** Customer-facing availability wording, shared by static pages and the client script. */
export function availabilityLabel(available: boolean): string {
  return available ? 'Disponible' : 'Sin stock';
}
