import { productAvailable } from './availability';
import type { CustomKitLine } from './pricing';
import type { KitTemplateItem, Product } from './types';

/** Products per page in the builder grid. Pagination only shows above this. */
export const PAGE_SIZE = 12;

/** Lowercase, accent-free, single-spaced text for forgiving search. */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Keeps the products whose name or variant labels contain every word of the
 * query (accent- and case-insensitive). A blank query keeps everything.
 */
export function filterProducts(products: Product[], query: string): Product[] {
  const words = normalizeText(query).split(' ').filter(Boolean);
  if (words.length === 0) return products;
  return products.filter((product) => {
    const haystack = normalizeText([product.name, ...product.variants.map((v) => v.label)].join(' '));
    return words.every((word) => haystack.includes(word));
  });
}

export interface Page<T> {
  items: T[];
  page: number;
  pageCount: number;
  total: number;
  /** True only when the total exceeds the page size. */
  showPagination: boolean;
}

/** Slices one page (1-based). Out-of-range pages are clamped. */
export function paginate<T>(items: T[], page: number, pageSize: number = PAGE_SIZE): Page<T> {
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(pageCount, Math.max(1, Math.trunc(page) || 1));
  const start = (current - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page: current,
    pageCount,
    total,
    showPagination: total > pageSize,
  };
}

export function quantityOf(lines: CustomKitLine[], productId: string): number {
  return lines.find((line) => line.productId === productId)?.quantity ?? 0;
}

export function totalUnits(lines: CustomKitLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

/**
 * Sets one product's quantity, clamped to 0..max. Zero removes the line.
 * Returns a new array; new lines go to the end so the box keeps its order.
 */
export function setLineQuantity(
  lines: CustomKitLine[],
  productId: string,
  quantity: number,
  max: number,
): CustomKitLine[] {
  const next = Math.min(Math.max(0, Math.trunc(quantity) || 0), Math.max(0, max));
  const exists = lines.some((line) => line.productId === productId);
  if (next === 0) return lines.filter((line) => line.productId !== productId);
  if (!exists) return [...lines, { productId, quantity: next }];
  return lines.map((line) => (line.productId === productId ? { productId, quantity: next } : line));
}

export interface LineAdjustment {
  productId: string;
  wanted: number;
  got: number;
}

export interface ReconcileResult {
  lines: CustomKitLine[];
  /** Lines that had to shrink or disappear because of stock or catalog changes. */
  adjustments: LineAdjustment[];
}

/**
 * Makes saved or copied lines safe against the current catalog: merges
 * duplicates, ignores invalid quantities, clamps to summed available stock and
 * drops unknown, inactive or sold-out products. Reports what changed.
 */
export function reconcileLines(lines: CustomKitLine[], products: Product[]): ReconcileResult {
  const byId = new Map(products.map((p) => [p.id, p]));
  const wanted = new Map<string, number>();
  for (const line of lines) {
    if (!Number.isInteger(line.quantity) || line.quantity <= 0) continue;
    wanted.set(line.productId, (wanted.get(line.productId) ?? 0) + line.quantity);
  }

  const result: CustomKitLine[] = [];
  const adjustments: LineAdjustment[] = [];
  for (const [productId, quantity] of wanted) {
    const product = byId.get(productId);
    const usable = product && product.active && product.variants.length > 0;
    const max = usable ? productAvailable(product) : 0;
    const got = Math.min(quantity, max);
    if (got > 0) result.push({ productId, quantity: got });
    if (got < quantity) adjustments.push({ productId, wanted: quantity, got });
  }
  return { lines: result, adjustments };
}

/** Copies a pre-designed kit recipe (product + quantity) as builder lines. */
export function baseLinesFromKit(
  kitId: string,
  items: KitTemplateItem[],
  products: Product[],
): ReconcileResult {
  const recipe = items
    .filter((item) => item.kitId === kitId)
    .map((item) => ({ productId: item.productId, quantity: item.quantity }));
  return reconcileLines(recipe, products);
}

/** Customer-facing sentence explaining what changed in the box, or '' if nothing did. */
export function describeAdjustments(adjustments: LineAdjustment[], products: Product[]): string {
  if (adjustments.length === 0) return '';
  const names = new Map(products.map((p) => [p.id, p.name]));
  const parts = adjustments.map(({ productId, wanted, got }) => {
    const name = names.get(productId);
    if (!name) return 'Un producto: ya no está disponible, lo sacamos';
    if (got === 0) return `${name}: sin stock, lo sacamos`;
    return `${name}: pediste ${wanted} y quedan ${got}`;
  });
  return `Ajustamos la caja al stock de hoy. ${parts.join('; ')}.`;
}
