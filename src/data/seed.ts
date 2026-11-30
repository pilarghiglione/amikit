import type { Seed } from './repository';
import seedJson from './seed.json';

/**
 * Demo catalog. Kits and prices come from the client (to be reconfirmed);
 * every product is an unconfirmed example and is flagged `example: true`.
 */
export const seed = seedJson as Seed;
