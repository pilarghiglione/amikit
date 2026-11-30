/** Uppercase letters and digits without look-alikes (no 0/O, 1/I/L). */
export const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

const CODE_LENGTH = 4;

/** Generates a short, human-friendly order code such as "AK-7QX2". */
export function generateOrderCode(random: () => number = Math.random): string {
  let suffix = '';
  for (let i = 0; i < CODE_LENGTH; i++) {
    suffix += CODE_ALPHABET[Math.floor(random() * CODE_ALPHABET.length)];
  }
  return `AK-${suffix}`;
}
