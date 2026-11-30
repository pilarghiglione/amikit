import type { Fulfillment, PaymentMethod } from '../domain/types';
import type { StorageLike } from './repository';

/** Returning-customer details, kept on this device only to prefill the order form. */
export const PROFILE_KEY = 'amikit:v1:profile';

/** Every field is optional: whatever survives validation is used. The dedication is never stored. */
export interface CustomerProfile {
  customerName?: string;
  fulfillment?: Fulfillment;
  address?: string;
  paymentMethod?: PaymentMethod;
}

const MAX_TEXT = 200;

function text(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value.slice(0, MAX_TEXT) : undefined;
}

/** Reads the profile. Missing, blocked, corrupt or empty data all mean "no profile". */
export function getProfile(storage: StorageLike | null): CustomerProfile | null {
  if (!storage) return null;
  let raw: string | null;
  try {
    raw = storage.getItem(PROFILE_KEY);
  } catch {
    return null;
  }
  if (raw === null) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    clearProfile(storage);
    return null;
  }
  if (typeof parsed !== 'object' || parsed === null) {
    clearProfile(storage);
    return null;
  }

  const data = parsed as Record<string, unknown>;
  const profile: CustomerProfile = {};
  const customerName = text(data.customerName);
  const address = text(data.address);
  if (customerName) profile.customerName = customerName;
  if (data.fulfillment === 'pickup' || data.fulfillment === 'delivery') profile.fulfillment = data.fulfillment;
  if (address) profile.address = address;
  if (data.paymentMethod === 'transfer' || data.paymentMethod === 'cash') profile.paymentMethod = data.paymentMethod;
  return Object.keys(profile).length > 0 ? profile : null;
}

/** Saves only the four remembered fields; anything else passed in is ignored. */
export function setProfile(storage: StorageLike | null, profile: CustomerProfile): void {
  if (!storage) return;
  const { customerName, fulfillment, address, paymentMethod } = profile;
  try {
    storage.setItem(PROFILE_KEY, JSON.stringify({ customerName, fulfillment, address, paymentMethod }));
  } catch {
    // Quota or blocked storage: the form simply will not be prefilled next time.
  }
}

export function clearProfile(storage: StorageLike | null): void {
  if (!storage) return;
  try {
    storage.removeItem(PROFILE_KEY);
  } catch {
    // Nothing to clean up if storage is blocked.
  }
}
