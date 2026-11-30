import { useCallback, useEffect, useMemo, useState } from 'react';
import { createRepository } from '../../data';
import type { Repository } from '../../data/repository';
import type { KitTemplate, KitTemplateItem, Order, Product, StockMovement } from '../../domain';

export interface AdminData {
  products: Product[];
  kits: KitTemplate[];
  kitItems: KitTemplateItem[];
  orders: Order[];
  movements: StockMovement[];
}

/**
 * Loads everything the admin screens need and keeps it fresh: after any action
 * (reload), when another tab writes to storage, and when the tab regains focus.
 * Orders placed on the public site in the same browser show up on their own.
 */
export function useAdminData(): { repo: Repository; data: AdminData | null; reload: () => Promise<void> } {
  const repo = useMemo(() => createRepository(), []);
  const [data, setData] = useState<AdminData | null>(null);

  const reload = useCallback(async () => {
    const [products, kits, kitItems, orders, movements] = await Promise.all([
      repo.listProducts(),
      repo.listKits(),
      repo.listKitItems(),
      repo.listOrders(),
      repo.listStockMovements(),
    ]);
    setData({ products, kits, kitItems, orders, movements });
  }, [repo]);

  useEffect(() => {
    reload().catch(() => setData({ products: [], kits: [], kitItems: [], orders: [], movements: [] }));
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key.startsWith('amikit:v1:')) void reload();
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') void reload();
    };
    window.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [reload]);

  return { repo, data, reload };
}
