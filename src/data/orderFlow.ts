import {
  aggregateLines,
  createCustomOrder,
  createKitOrder,
  findShortages,
  generateOrderCode,
} from '../domain';
import type { CustomKitLine, CustomerInput, Order, Shortage } from '../domain';
import { clearDraft, getDraft } from './draft';
import type { Repository, StorageLike } from './repository';

export type OrderSource = { type: 'kit'; kitId: string } | { type: 'custom' };

export type PlaceOrderResult =
  | { ok: true; order: Order }
  | { ok: false; reason: 'kit_not_found' | 'empty_draft' }
  | { ok: false; reason: 'shortage'; shortages: Shortage[] };

export interface PlaceOrderParams {
  repo: Repository;
  storage: StorageLike | null;
  source: OrderSource;
  input: CustomerInput;
  now?: Date;
  random?: () => number;
}

/** Normalizes what a customer typed or a link carried: trimmed and upper-case. */
export function normalizeCode(code: string): string {
  return code.trim().toUpperCase();
}

export async function findOrderByCode(repo: Repository, code: string): Promise<Order | undefined> {
  const wanted = normalizeCode(code);
  if (!wanted) return undefined;
  return (await repo.listOrders()).find((order) => order.code === wanted);
}

async function freshCode(repo: Repository, random: () => number): Promise<string> {
  const taken = new Set((await repo.listOrders()).map((order) => order.code));
  for (let attempt = 0; attempt < 50; attempt++) {
    const code = generateOrderCode(random);
    if (!taken.has(code)) return code;
  }
  throw new Error('Could not generate a free order code');
}

/**
 * Creates the order exactly as the business rules say: Pending, no stock
 * reserved, no variant chosen. Stock is re-read from the repository right
 * before saving, so a sold-out product blocks the order instead of slipping in.
 * A custom order also clears the draft; a pre-designed kit leaves it alone.
 */
export async function placeOrder(params: PlaceOrderParams): Promise<PlaceOrderResult> {
  const { repo, storage, source, input, now = new Date(), random = Math.random } = params;
  const products = await repo.listProducts();

  let lines: CustomKitLine[];
  let build: (code: string) => Order;
  const meta = (code: string) => ({ id: `ord-${code}`, code, now: now.toISOString() });

  if (source.type === 'kit') {
    const kit = await repo.getKit(source.kitId);
    if (!kit || !kit.active) return { ok: false, reason: 'kit_not_found' };
    const recipe = await repo.listKitItems(kit.id);
    lines = recipe.map((r) => ({ productId: r.productId, quantity: r.quantity }));
    build = (code) => createKitOrder(kit, recipe, products, input, meta(code));
  } else {
    lines = aggregateLines(getDraft(storage)?.lines ?? []);
    if (lines.length === 0) return { ok: false, reason: 'empty_draft' };
    const merged = lines;
    build = (code) => createCustomOrder(merged, products, input, meta(code));
  }

  const shortages = findShortages(lines, products);
  if (shortages.length > 0) return { ok: false, reason: 'shortage', shortages };

  const order = build(await freshCode(repo, random));
  await repo.saveOrder(order);
  if (source.type === 'custom') clearDraft(storage);
  return { ok: true, order };
}

/** Prefix of the per-order flag that remembers WhatsApp was already opened for it. */
export const WA_OPENED_PREFIX = 'amikit:v1:wa-opened:';

/**
 * True the first time it is asked for a given order code. The confirmation page
 * opens WhatsApp by itself only once, so a reload or the back button never
 * throws the customer into the chat again. Without storage we cannot remember,
 * so we do not auto-open at all (the button is still there).
 */
export function shouldAutoOpenWhatsApp(storage: StorageLike | null, code: string): boolean {
  if (!storage) return false;
  const key = WA_OPENED_PREFIX + normalizeCode(code);
  try {
    if (storage.getItem(key) !== null) return false;
    storage.setItem(key, '1');
    return true;
  } catch {
    return false;
  }
}
