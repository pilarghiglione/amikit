import { productPrice } from '../../domain';
import type { CustomKitLine, KitTemplate, KitTemplateItem, Order, Product } from '../../domain';

export interface SummaryLine {
  key: string;
  name: string;
  quantity: number;
  /** Only shown for custom kits, where the total is the sum of the lines. */
  unitPrice?: number;
  example?: boolean;
}

export interface SummaryModel {
  kind: 'kit' | 'custom';
  title: string;
  lines: SummaryLine[];
  total: number;
}

const MISSING_PRODUCT = 'Producto que ya no está';

function byId(products: Product[]): Map<string, Product> {
  return new Map(products.map((p) => [p.id, p]));
}

/** A pre-designed kit: fixed price, recipe lines without prices. */
export function summaryFromKit(kit: KitTemplate, recipe: KitTemplateItem[], products: Product[]): SummaryModel {
  const lookup = byId(products);
  return {
    kind: 'kit',
    title: kit.name,
    total: kit.price,
    lines: recipe
      .filter((item) => item.kitId === kit.id)
      .map((item) => {
        const product = lookup.get(item.productId);
        return {
          key: item.productId,
          name: product?.name ?? MISSING_PRODUCT,
          quantity: item.quantity,
          example: product?.example,
        };
      }),
  };
}

/**
 * A custom kit: total is the sum of the lines. Unknown or priceless products are
 * kept in the list (so the customer sees them) but add nothing to the total.
 */
export function summaryFromLines(lines: CustomKitLine[], products: Product[]): SummaryModel {
  const lookup = byId(products);
  let total = 0;
  const rows = lines.map((line): SummaryLine => {
    const product = lookup.get(line.productId);
    const unitPrice = product && product.variants.length > 0 ? productPrice(product) : undefined;
    if (unitPrice !== undefined) total += unitPrice * line.quantity;
    return {
      key: line.productId,
      name: product?.name ?? MISSING_PRODUCT,
      quantity: line.quantity,
      unitPrice,
      example: product?.example,
    };
  });
  return { kind: 'custom', title: 'Kit armado por vos', lines: rows, total };
}

/** A saved order, for the confirmation page. The order's own total wins. */
export function summaryFromOrder(order: Order, products: Product[]): SummaryModel {
  const lookup = byId(products);
  return {
    kind: order.kind,
    title: order.kind === 'kit' ? (order.kitName ?? 'Kit armado') : 'Kit armado por vos',
    total: order.total,
    lines: order.items.map((item) => ({
      key: item.productId,
      name: item.productName,
      quantity: item.quantity,
      example: lookup.get(item.productId)?.example,
    })),
  };
}
