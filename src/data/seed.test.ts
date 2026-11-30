import { describe, expect, it } from 'vitest';
import { seed } from './seed';
import { kitAvailability } from '../domain/availability';
import { productPrice } from '../domain/pricing';

describe('seed data', () => {
  it('has the six pre-designed kits with client prices', () => {
    const prices = Object.fromEntries(seed.kits.map((k) => [k.id, k.price]));
    expect(prices).toEqual({
      'mini-1': 15000,
      'mini-2': 15000,
      'medio-1': 22000,
      'medio-2': 22000,
      'premium-ella': 30000,
      'premium-el': 30000,
    });
  });

  it('has the recipes from the discovery notes', () => {
    const recipeOf = (id: string) =>
      seed.kitItems.filter((i) => i.kitId === id).map((i) => `${i.productId}x${i.quantity}`);
    expect(recipeOf('mini-1')).toEqual([
      'crema-manosx1',
      'balsamo-labialx1',
      'mascara-facialx1',
      'toallitas-desmaquillantesx1',
    ]);
    expect(recipeOf('medio-2')).toContain('enjuague-bucalx2');
    expect(recipeOf('premium-el')).toContain('enjuague-bucalx2');
    expect(recipeOf('premium-ella')).toHaveLength(6);
  });

  it('references only products that exist', () => {
    const ids = new Set(seed.products.map((p) => p.id));
    for (const item of seed.kitItems) expect(ids.has(item.productId)).toBe(true);
  });

  it('keeps the catalog under 30 products, each with variants and a price', () => {
    expect(seed.products.length).toBeGreaterThanOrEqual(14);
    expect(seed.products.length).toBeLessThan(30);
    for (const p of seed.products) {
      expect(p.variants.length).toBeGreaterThan(0);
      expect(Number.isInteger(productPrice(p))).toBe(true);
      for (const v of p.variants) expect(v.productId).toBe(p.id);
    }
  });

  it('flags every product as an unconfirmed example', () => {
    expect(seed.products.every((p) => p.example === true)).toBe(true);
  });

  it('has unique variant ids, with the lip balm flavours from the brief', () => {
    const all = seed.products.flatMap((p) => p.variants.map((v) => v.id));
    expect(new Set(all).size).toBe(all.length);
    const balm = seed.products.find((p) => p.id === 'balsamo-labial')!;
    expect(balm.variants.map((v) => v.label)).toEqual(['Coco', 'Lavanda', 'Aloe']);
  });

  it('starts with nothing reserved, and every kit available', () => {
    for (const p of seed.products) for (const v of p.variants) expect(v.reserved).toBe(0);
    for (const kit of seed.kits) {
      expect(kitAvailability(kit, seed.kitItems, seed.products).available).toBe(true);
    }
  });

  it('points photos only at files that ship in public/img', async () => {
    const { existsSync } = await import('node:fs');
    const photos = [...seed.products.map((p) => p.photo), ...seed.kits.map((k) => k.photo)].filter(
      (p): p is string => Boolean(p),
    );
    for (const photo of photos) expect(existsSync(`public${photo}`)).toBe(true);
  });
});
