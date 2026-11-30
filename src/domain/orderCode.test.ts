import { describe, expect, it } from 'vitest';
import { CODE_ALPHABET, generateOrderCode } from './orderCode';

describe('generateOrderCode', () => {
  it('has the AK-XXXX shape', () => {
    expect(generateOrderCode()).toMatch(/^AK-[A-Z0-9]{4}$/);
  });

  it('never uses ambiguous characters', () => {
    for (const ch of ['0', 'O', '1', 'I', 'L']) {
      expect(CODE_ALPHABET).not.toContain(ch);
    }
    for (let i = 0; i < 500; i++) {
      expect(generateOrderCode().slice(3)).not.toMatch(/[01OIL]/);
    }
  });

  it('is deterministic for an injected random source', () => {
    expect(generateOrderCode(() => 0)).toBe(`AK-${CODE_ALPHABET[0].repeat(4)}`);
    const last = CODE_ALPHABET[CODE_ALPHABET.length - 1];
    expect(generateOrderCode(() => 0.999999)).toBe(`AK-${last.repeat(4)}`);
  });
});
