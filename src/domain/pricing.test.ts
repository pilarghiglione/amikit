import { describe, expect, it } from 'vitest';
import { customKitTotal, formatARS, productPrice } from './pricing';
import { product, variant } from './fixtures';

const cream = product('cream', [variant('c1', 'cream', 5, 0, 4500)]);
const balm = product('balm', [
  variant('b1', 'balm', 5, 0, 3000),
  variant('b2', 'balm', 5, 0, 3500),
]);

describe('productPrice', () => {
  it('uses the lowest variant price', () => {
    expect(productPrice(balm)).toBe(3000);
  });

  it('throws for a product without variants', () => {
    expect(() => productPrice(product('empty', []))).toThrow();
  });
});

describe('customKitTotal', () => {
  it('is the plain sum of products, with no box fee', () => {
    const total = customKitTotal(
      [
        { productId: 'cream', quantity: 1 },
        { productId: 'balm', quantity: 2 },
      ],
      [cream, balm],
    );
    expect(total).toBe(4500 + 3000 * 2);
  });

  it('is zero for an empty kit', () => {
    expect(customKitTotal([], [cream])).toBe(0);
  });

  it('throws for an unknown product instead of silently undercounting', () => {
    expect(() => customKitTotal([{ productId: 'ghost', quantity: 1 }], [cream])).toThrow(/ghost/);
  });
});

describe('formatARS', () => {
  it('groups thousands with dots and prefixes the peso sign', () => {
    expect(formatARS(15000)).toBe('$15.000');
    expect(formatARS(1234567)).toBe('$1.234.567');
    expect(formatARS(950)).toBe('$950');
    expect(formatARS(0)).toBe('$0');
  });
});
