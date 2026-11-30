import { LocalStorageRepository, browserStorage, type Repository } from './repository';
import { seed } from './seed';

/** Default repository for the demo: browser localStorage over the JSON seed. */
export function createRepository(): Repository {
  return new LocalStorageRepository(browserStorage(), seed);
}
