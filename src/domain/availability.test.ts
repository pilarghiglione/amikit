import { describe, expect, it } from 'vitest';
import { availableStock, kitAvailability, productAvailable } from './availability';
import { kit, product, recipe, variant } from './fixtures';

describe('availableStock', () => {
  it('is physical stock minus reserved stock', () => {
    expect(availableStock(variant('v', 'p', 10, 3))).toBe(7);
  });

  it('never goes below zero when data is inconsistent', () => {
    expect(availableStock(variant('v', 'p', 2, 5))).toBe(0);
  });
});

describe('productAvailable', () => {
  it('sums available stock across variants', () => {
    const p = product('balm', [variant('a', 'balm', 2, 1), variant('b', 'balm', 3, 0)]);
    expect(productAvailable(p)).toBe(4);
  });

  it('is zero for a product without variants', () => {
    expect(productAvailable(product('balm', []))).toBe(0);
  });
});

describe('kitAvailability', () => {
  const balm = (stock: number, reserved = 0) =>
    product('balm', [variant('balm-coco', 'balm', stock, reserved)]);

  it('is available when summed variant stock covers every recipe quantity', () => {
    const mouthwash = product('mouthwash', [
      variant('mw-1', 'mouthwash', 1),
      variant('mw-2', 'mouthwash', 1),
    ]);
    const result = kitAvailability(kit, recipe, [balm(1), mouthwash]);
    expect(result.available).toBe(true);
    expect(result.shortages).toEqual([]);
  });

  it('is unavailable by stock when one recipe product falls short, naming the shortage', () => {
    const mouthwash = product('mouthwash', [variant('mw-1', 'mouthwash', 1)]);
    const result = kitAvailability(kit, recipe, [balm(1), mouthwash]);
    expect(result.available).toBe(false);
    expect(result.shortages).toEqual([
      { productId: 'mouthwash', required: 2, available: 1 },
    ]);
  });

  it('counts reserved stock as not available', () => {
    const mouthwash = product('mouthwash', [variant('mw-1', 'mouthwash', 5)]);
    const result = kitAvailability(kit, recipe, [balm(1, 1), mouthwash]);
    expect(result.available).toBe(false);
    expect(result.shortages[0]).toEqual({ productId: 'balm', required: 1, available: 0 });
  });

  it('treats a recipe product missing from the catalog as a shortage', () => {
    const result = kitAvailability(kit, recipe, [balm(1)]);
    expect(result.available).toBe(false);
    expect(result.shortages.map((s) => s.productId)).toContain('mouthwash');
  });

  it('ignores recipe lines of other kits', () => {
    const mouthwash = product('mouthwash', [variant('mw-1', 'mouthwash', 2)]);
    expect(kitAvailability(kit, recipe, [balm(1), mouthwash]).available).toBe(true);
  });

  it('treats an inactive product as unavailable', () => {
    const mouthwash = { ...product('mouthwash', [variant('mw-1', 'mouthwash', 9)]), active: false };
    expect(kitAvailability(kit, recipe, [balm(1), mouthwash]).available).toBe(false);
  });
});
