import { productAvailable } from './availability';
import type { CustomKitLine } from './pricing';
import type { CustomerInput } from './orders';
import type { Product } from './types';

/** Longest dedication the customer can write (after trimming). */
export const DEDICATION_MAX = 160;
const NAME_MAX = 80;
const ADDRESS_MAX = 160;

/** Demo-level rate guard: minimum time between two submit attempts. */
export const MIN_SUBMIT_GAP_MS = 2000;

export type FormField = 'customerName' | 'fulfillment' | 'address' | 'dedication' | 'paymentMethod';

/** Raw values as they come out of the form controls. */
export interface OrderFormValues {
  customerName: string;
  fulfillment: string;
  address: string;
  dedication: string;
  paymentMethod: string;
}

export type FormErrors = Partial<Record<FormField, string>>;

export type FormValidation =
  | { ok: true; value: CustomerInput }
  | { ok: false; errors: FormErrors };

/**
 * Validates the five order fields. Messages are customer-facing (es-AR) and say
 * both the problem and what to do. Errors come back in the order of the form.
 */
export function validateOrderForm(values: OrderFormValues): FormValidation {
  const errors: FormErrors = {};

  const name = values.customerName.trim();
  if (!name) errors.customerName = 'Escribí tu nombre para que sepamos a quién entregar el kit.';
  else if (name.length > NAME_MAX) errors.customerName = `El nombre es muy largo. Usá hasta ${NAME_MAX} caracteres.`;

  const fulfillment = values.fulfillment;
  if (fulfillment !== 'pickup' && fulfillment !== 'delivery') {
    errors.fulfillment = 'Elegí si retirás o preferís envío a domicilio.';
  }

  const address = values.address.trim();
  if (fulfillment === 'delivery') {
    if (!address) errors.address = 'Escribí la dirección de entrega en Posadas.';
    else if (address.length > ADDRESS_MAX) errors.address = `La dirección es muy larga. Usá hasta ${ADDRESS_MAX} caracteres.`;
  }

  const dedication = values.dedication.replace(/\r\n?/g, '\n').trim();
  if (dedication.length > DEDICATION_MAX) {
    errors.dedication = `La dedicatoria puede tener hasta ${DEDICATION_MAX} caracteres. Acortala un poco.`;
  }

  const payment = values.paymentMethod;
  if (payment !== 'transfer' && payment !== 'cash') {
    errors.paymentMethod = 'Elegí cómo vas a pagar: transferencia o efectivo.';
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    value: {
      customerName: name,
      fulfillment: fulfillment as CustomerInput['fulfillment'],
      address: fulfillment === 'delivery' ? address : undefined,
      dedication: dedication || undefined,
      paymentMethod: payment as CustomerInput['paymentMethod'],
    },
  };
}

export type SubmitGuard =
  | { allowed: true }
  | { allowed: false; reason: 'honeypot' }
  | { allowed: false; reason: 'too_fast'; retryInMs: number };

/**
 * Demo-level anti-spam: a hidden field only bots fill in, and a minimum gap
 * between attempts. A real deployment needs server-side checks as well.
 */
export function guardSubmit(input: { honeypot: string; lastAttemptAt: number | null; now: number }): SubmitGuard {
  if (input.honeypot.trim() !== '') return { allowed: false, reason: 'honeypot' };
  if (input.lastAttemptAt !== null) {
    const elapsed = input.now - input.lastAttemptAt;
    if (elapsed < MIN_SUBMIT_GAP_MS) {
      return { allowed: false, reason: 'too_fast', retryInMs: MIN_SUBMIT_GAP_MS - elapsed };
    }
  }
  return { allowed: true };
}

/** Merges duplicated products and drops invalid quantities, keeping first-seen order. */
export function aggregateLines(lines: CustomKitLine[]): CustomKitLine[] {
  const totals = new Map<string, number>();
  for (const line of lines) {
    if (!Number.isInteger(line.quantity) || line.quantity <= 0) continue;
    totals.set(line.productId, (totals.get(line.productId) ?? 0) + line.quantity);
  }
  return [...totals].map(([productId, quantity]) => ({ productId, quantity }));
}

export interface Shortage {
  productId: string;
  name: string;
  required: number;
  available: number;
}

/**
 * Products that the current catalog can no longer cover. Used both when the page
 * opens and again right before the order is saved, because stock moves meanwhile.
 */
export function findShortages(lines: CustomKitLine[], products: Product[]): Shortage[] {
  const byId = new Map(products.map((p) => [p.id, p]));
  const shortages: Shortage[] = [];
  for (const { productId, quantity } of aggregateLines(lines)) {
    const product = byId.get(productId);
    const available = product && product.active ? productAvailable(product) : 0;
    if (available < quantity) {
      shortages.push({ productId, name: product?.name ?? 'Un producto', required: quantity, available });
    }
  }
  return shortages;
}

/** Customer-facing list of what is short, or '' when nothing is. */
export function describeShortages(shortages: Shortage[]): string {
  return shortages
    .map((s) => (s.available === 0 ? `${s.name} (sin stock)` : `${s.name} (pedís ${s.required}, quedan ${s.available})`))
    .join('; ');
}
