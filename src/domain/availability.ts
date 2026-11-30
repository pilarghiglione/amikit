import type { KitTemplate, KitTemplateItem, Product, Variant } from './types';

/** Available stock = physical stock - reserved stock (business rule 7). */
export function availableStock(variant: Variant): number {
  return Math.max(0, variant.stock - variant.reserved);
}

/** Summed available stock across every variant of a product. */
export function productAvailable(product: Product): number {
  return product.variants.reduce((sum, v) => sum + availableStock(v), 0);
}

export interface KitShortage {
  productId: string;
  required: number;
  available: number;
}

export interface KitAvailability {
  available: boolean;
  shortages: KitShortage[];
}

/**
 * Business rule 6: a kit is available when, for each product in its recipe,
 * the summed available stock of that product's variants covers the quantity.
 * Inactive or unknown products count as zero available.
 */
export function kitAvailability(
  kit: KitTemplate,
  items: KitTemplateItem[],
  products: Product[],
): KitAvailability {
  const byId = new Map(products.map((p) => [p.id, p]));
  const shortages: KitShortage[] = [];

  for (const item of items) {
    if (item.kitId !== kit.id) continue;
    const product = byId.get(item.productId);
    const available = product && product.active ? productAvailable(product) : 0;
    if (available < item.quantity) {
      shortages.push({
        productId: item.productId,
        required: item.quantity,
        available,
      });
    }
  }

  return { available: shortages.length === 0, shortages };
}
