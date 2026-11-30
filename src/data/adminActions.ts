import {
  adjustStock,
  advanceOrder,
  buildKit,
  buildProduct,
  cancelOrder,
  confirmOrder,
  describeAdjustError,
  describeOrderError,
  normalizeAssignments,
  validateKitForm,
  validateProductForm,
} from '../domain';
import type {
  AdjustMeta,
  CatalogErrors,
  KitFormValues,
  Order,
  OrderTransition,
  Product,
  ProductFormValues,
  StockAdjustment,
  VariantAssignment,
} from '../domain';
import type { Repository } from './repository';

/*
 * Admin use cases. Each one re-reads the repository, runs the domain rule,
 * and only writes when the rule accepts. The UI never touches stock directly.
 */

export type ActionResult =
  | { ok: true; id?: string }
  | { ok: false; error: string; message: string; errors?: CatalogErrors };

const ok = (id?: string): ActionResult => ({ ok: true, id });

async function persistTransition(repo: Repository, transition: OrderTransition): Promise<void> {
  if (!transition.ok) return;
  await repo.saveOrder(transition.order);
  await repo.saveProducts(transition.products);
  if (transition.movements.length > 0) await repo.saveStockMovements(transition.movements);
}

async function runTransition(
  repo: Repository,
  orderId: string,
  run: (order: Order, products: Product[]) => OrderTransition,
): Promise<ActionResult> {
  const [order, products] = await Promise.all([repo.getOrder(orderId), repo.listProducts()]);
  if (!order) return { ok: false, error: 'order_not_found', message: 'No encontramos ese pedido. Actualizá la lista.' };
  const transition = run(order, products);
  if (!transition.ok) {
    return { ok: false, error: transition.error, message: describeOrderError(transition.error, transition.detail, products) };
  }
  await persistTransition(repo, transition);
  return ok(order.id);
}

export function confirmOrderAction(
  repo: Repository,
  orderId: string,
  assignments: Record<string, VariantAssignment[]>,
  now: string,
): Promise<ActionResult> {
  const cleaned = Object.fromEntries(Object.entries(assignments).map(([id, list]) => [id, normalizeAssignments(list)]));
  return runTransition(repo, orderId, (order, products) => confirmOrder(order, products, cleaned, now));
}

/** Confirmed -> Assembled -> Delivered. */
export function advanceOrderAction(repo: Repository, orderId: string, now: string): Promise<ActionResult> {
  return runTransition(repo, orderId, (order, products) => advanceOrder(order, products, now));
}

export function cancelOrderAction(repo: Repository, orderId: string, now: string): Promise<ActionResult> {
  return runTransition(repo, orderId, (order, products) => cancelOrder(order, products, now));
}

export async function adjustStockAction(
  repo: Repository,
  variantId: string,
  adjustment: StockAdjustment,
  meta: Omit<AdjustMeta, 'id'> & { id?: string },
): Promise<ActionResult> {
  const products = await repo.listProducts();
  const id = meta.id ?? `adjust:${variantId}:${meta.now}:${Math.random().toString(36).slice(2, 8)}`;
  const result = adjustStock(products, variantId, adjustment, { ...meta, id });
  if (!result.ok) return { ok: false, error: result.error, message: describeAdjustError(result.error) };
  await repo.saveProducts(result.products);
  await repo.saveStockMovements([result.movement]);
  return ok(variantId);
}

const INVALID_FORM = 'Revisá los campos marcados.';

export async function saveProductAction(
  repo: Repository,
  values: ProductFormValues,
  existingId: string | undefined,
  now: string,
): Promise<ActionResult> {
  const validation = validateProductForm(values);
  if (!validation.ok) return { ok: false, error: 'invalid', message: INVALID_FORM, errors: validation.errors };

  const products = await repo.listProducts();
  const existing = existingId ? products.find((p) => p.id === existingId) : undefined;
  if (existingId && !existing) {
    return { ok: false, error: 'not_found', message: 'Ese producto ya no existe. Actualizá la lista.' };
  }
  const taken = new Set(products.flatMap((p) => [p.id, ...p.variants.map((v) => v.id)]));
  const { product, loaded } = buildProduct(values, existing, taken);
  await repo.saveProduct(product);
  if (loaded.length > 0) {
    await repo.saveStockMovements(
      loaded.map((l) => ({
        id: `load:${l.variantId}:${now}`,
        variantId: l.variantId,
        reason: 'load' as const,
        stockDelta: l.quantity,
        reservedDelta: 0,
        timestamp: now,
        note: 'Stock inicial',
      })),
    );
  }
  return ok(product.id);
}

export async function saveKitAction(repo: Repository, values: KitFormValues, existingId: string | undefined): Promise<ActionResult> {
  const [products, kits] = await Promise.all([repo.listProducts(), repo.listKits()]);
  const validation = validateKitForm(values, products);
  if (!validation.ok) return { ok: false, error: 'invalid', message: INVALID_FORM, errors: validation.errors };

  const existing = existingId ? kits.find((k) => k.id === existingId) : undefined;
  if (existingId && !existing) {
    return { ok: false, error: 'not_found', message: 'Ese kit ya no existe. Actualizá la lista.' };
  }
  const { kit, items } = buildKit(values, existing, new Set(kits.map((k) => k.id)));
  await repo.saveKit(kit);
  await repo.saveKitItems(kit.id, items);
  return ok(kit.id);
}
