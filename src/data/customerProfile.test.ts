import { describe, expect, it } from 'vitest';
import { PROFILE_KEY, clearProfile, getProfile, setProfile } from './customerProfile';
import type { StorageLike } from './repository';

class MemoryStorage implements StorageLike {
  data = new Map<string, string>();
  getItem(key: string) {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.data.set(key, value);
  }
  removeItem(key: string) {
    this.data.delete(key);
  }
}

class BrokenStorage implements StorageLike {
  getItem(): string | null {
    throw new Error('blocked');
  }
  setItem(): void {
    throw new Error('quota');
  }
  removeItem(): void {
    throw new Error('blocked');
  }
}

const profile = {
  customerName: 'Lucía',
  fulfillment: 'delivery' as const,
  address: 'Colón 123',
  paymentMethod: 'cash' as const,
};

describe('customer profile', () => {
  it('round-trips the remembered fields', () => {
    const storage = new MemoryStorage();
    setProfile(storage, profile);
    expect(getProfile(storage)).toEqual(profile);
  });

  it('never stores the dedication, even if it is passed in', () => {
    const storage = new MemoryStorage();
    setProfile(storage, { ...profile, dedication: 'Feliz cumple' } as typeof profile);
    expect(storage.data.get(PROFILE_KEY)).not.toContain('Feliz');
  });

  it('returns null when nothing is saved or storage is missing', () => {
    expect(getProfile(new MemoryStorage())).toBeNull();
    expect(getProfile(null)).toBeNull();
  });

  it('discards corrupt data and wrong shapes', () => {
    const storage = new MemoryStorage();
    storage.setItem(PROFILE_KEY, '{oops');
    expect(getProfile(storage)).toBeNull();
    expect(storage.data.has(PROFILE_KEY)).toBe(false);

    storage.setItem(PROFILE_KEY, JSON.stringify({ customerName: 5 }));
    expect(getProfile(storage)).toBeNull();
  });

  it('keeps valid fields and drops invalid enum values', () => {
    const storage = new MemoryStorage();
    storage.setItem(
      PROFILE_KEY,
      JSON.stringify({ customerName: 'Ana', fulfillment: 'drone', address: 'X', paymentMethod: 'cuotas' }),
    );
    expect(getProfile(storage)).toEqual({ customerName: 'Ana', address: 'X' });
  });

  it('clears the saved data', () => {
    const storage = new MemoryStorage();
    setProfile(storage, profile);
    clearProfile(storage);
    expect(getProfile(storage)).toBeNull();
  });

  it('never throws when storage is blocked', () => {
    const broken = new BrokenStorage();
    expect(() => setProfile(broken, profile)).not.toThrow();
    expect(() => clearProfile(broken)).not.toThrow();
    expect(getProfile(broken)).toBeNull();
  });
});
