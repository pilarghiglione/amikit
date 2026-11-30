import type {
  KitTemplate,
  KitTemplateItem,
  Order,
  Product,
  StockMovement,
} from '../domain/types';

/**
 * Data access boundary. The UI and domain only talk to this interface, so the
 * localStorage implementation can be replaced by a real backend (for example
 * Supabase) without touching business logic. Every method is async on purpose.
 */
export interface Repository {
  listProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  saveProduct(product: Product): Promise<void>;
  /** Replaces the whole catalog (used after stock changes and catalog loading). */
  saveProducts(products: Product[]): Promise<void>;

  listKits(): Promise<KitTemplate[]>;
  getKit(id: string): Promise<KitTemplate | undefined>;
  saveKit(kit: KitTemplate): Promise<void>;
  listKitItems(kitId?: string): Promise<KitTemplateItem[]>;
  saveKitItems(kitId: string, items: KitTemplateItem[]): Promise<void>;

  /** Newest first. */
  listOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  saveOrder(order: Order): Promise<void>;

  listStockMovements(variantId?: string): Promise<StockMovement[]>;
  /** Appends to the history; never rewrites old movements. */
  saveStockMovements(movements: StockMovement[]): Promise<void>;

  /** Drops saved data and goes back to the seed. */
  reset(): Promise<void>;
}

export interface Seed {
  products: Product[];
  kits: KitTemplate[];
  kitItems: KitTemplateItem[];
}

/** The subset of the Web Storage API used here, so tests can pass a double. */
export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const PREFIX = 'amikit:v1:';
const KEYS = ['products', 'kits', 'kitItems', 'orders', 'movements'] as const;
type Key = (typeof KEYS)[number];

/** Returns window.localStorage, or null on the server or when access is blocked. */
export function browserStorage(): StorageLike | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

function clone<T>(value: T): T {
  return structuredClone(value);
}

export class LocalStorageRepository implements Repository {
  /** In-memory copy; keeps the app usable when storage is missing or failing. */
  private memory = new Map<Key, unknown[]>();

  constructor(
    private readonly storage: StorageLike | null,
    private readonly seed: Seed,
  ) {}

  private seedFor(key: Key): unknown[] {
    switch (key) {
      case 'products':
        return this.seed.products;
      case 'kits':
        return this.seed.kits;
      case 'kitItems':
        return this.seed.kitItems;
      default:
        return [];
    }
  }

  private read<T>(key: Key): T[] {
    if (this.storage) {
      try {
        const raw = this.storage.getItem(PREFIX + key);
        if (raw !== null) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            this.memory.set(key, parsed);
            return clone(parsed) as T[];
          }
        }
      } catch {
        // Fall through to memory or seed.
      }
    }
    return clone((this.memory.get(key) ?? this.seedFor(key)) as T[]);
  }

  private write<T>(key: Key, value: T[]): void {
    this.memory.set(key, clone(value));
    if (!this.storage) return;
    try {
      this.storage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // Quota or blocked storage: the in-memory copy still works this session.
    }
  }

  private upsert<T extends { id: string }>(key: Key, item: T): void {
    const list = this.read<T>(key);
    const index = list.findIndex((x) => x.id === item.id);
    if (index >= 0) list[index] = item;
    else list.push(item);
    this.write(key, list);
  }

  async listProducts() {
    return this.read<Product>('products');
  }
  async getProduct(id: string) {
    return this.read<Product>('products').find((p) => p.id === id);
  }
  async saveProduct(product: Product) {
    this.upsert('products', product);
  }
  async saveProducts(products: Product[]) {
    this.write('products', products);
  }

  async listKits() {
    return this.read<KitTemplate>('kits');
  }
  async getKit(id: string) {
    return this.read<KitTemplate>('kits').find((k) => k.id === id);
  }
  async saveKit(kit: KitTemplate) {
    this.upsert('kits', kit);
  }
  async listKitItems(kitId?: string) {
    const items = this.read<KitTemplateItem>('kitItems');
    return kitId ? items.filter((i) => i.kitId === kitId) : items;
  }
  async saveKitItems(kitId: string, items: KitTemplateItem[]) {
    const others = this.read<KitTemplateItem>('kitItems').filter((i) => i.kitId !== kitId);
    this.write('kitItems', [...others, ...items]);
  }

  async listOrders() {
    return this.read<Order>('orders').sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  async getOrder(id: string) {
    return this.read<Order>('orders').find((o) => o.id === id);
  }
  async saveOrder(order: Order) {
    this.upsert('orders', order);
  }

  async listStockMovements(variantId?: string) {
    const all = this.read<StockMovement>('movements');
    return variantId ? all.filter((m) => m.variantId === variantId) : all;
  }
  async saveStockMovements(movements: StockMovement[]) {
    this.write('movements', [...this.read<StockMovement>('movements'), ...movements]);
  }

  async reset() {
    this.memory.clear();
    if (!this.storage) return;
    for (const key of KEYS) {
      try {
        this.storage.removeItem(PREFIX + key);
      } catch {
        // Nothing to clean up if storage is blocked.
      }
    }
  }
}
