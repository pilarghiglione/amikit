import type { Money, Product } from './types';

/**
 * Unit price of a product. Variants of one product are expected to share a
 * price in the demo; if they differ, the lowest one is shown ("desde").
 */
export function productPrice(product: Product): Money {
  if (product.variants.length === 0) {
    throw new Error(`Product ${product.id} has no variants, so it has no price`);
  }
  return Math.min(...product.variants.map((v) => v.price));
}

export interface CustomKitLine {
  productId: string;
  quantity: number;
}

/** Business rule 2: custom kit price = sum of chosen products, no box fee. */
export function customKitTotal(lines: CustomKitLine[], products: Product[]): Money {
  const byId = new Map(products.map((p) => [p.id, p]));
  return lines.reduce((sum, line) => {
    const product = byId.get(line.productId);
    if (!product) throw new Error(`Unknown product in kit: ${line.productId}`);
    return sum + productPrice(product) * line.quantity;
  }, 0);
}

/** Formats integer pesos as es-AR currency text, for example "$15.000". */
export function formatARS(amount: Money): string {
  const digits = Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `$${digits}`;
}
