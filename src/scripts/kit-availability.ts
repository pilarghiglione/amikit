import { kitAvailability } from '../domain/availability';
import { availabilityLabel, kitRecipe } from '../domain/kits';
import { formatARS } from '../domain/pricing';
import { createRepository } from '../data';
import type { KitTemplate } from '../domain/types';
import type { RecipeLine } from '../domain/kits';

/**
 * Admin can rename, reprice, deactivate or change the recipe of a kit. The page
 * was built from the seed, so those details are refreshed from the repository too.
 * Kits created in the admin have no static page; they only exist in the admin and builder.
 */
function syncKitDetails(root: HTMLElement, kit: KitTemplate, recipe: RecipeLine[]): void {
  root.querySelectorAll<HTMLElement>('[data-kit-name]').forEach((el) => {
    el.textContent = kit.name;
  });
  root.querySelectorAll<HTMLElement>('[data-kit-price]').forEach((el) => {
    el.textContent = formatARS(kit.price);
  });
  root.querySelectorAll<HTMLElement>('[data-kit-recipe]').forEach((list) => {
    list.replaceChildren(
      ...recipe.map((line) => {
        const item = document.createElement('li');
        const qty = document.createElement('span');
        qty.className = 'qty num';
        qty.textContent = String(line.quantity);
        const name = document.createElement('span');
        name.textContent = line.name;
        item.append(qty, name);
        return item;
      }),
    );
  });
  // Only list entries hide; the detail page stays reachable by its link.
  if (root.matches('article')) {
    root.hidden = !kit.active;
    const group = root.closest<HTMLElement>('.size-group');
    if (group) group.hidden = [...group.querySelectorAll('article')].every((entry) => (entry as HTMLElement).hidden);
  }
}

/**
 * Pages are built statically from the seed, so availability is correct for the
 * seed stock. Admin changes stock in localStorage, so on load we re-read the
 * repository and update every element marked with data-kit-id.
 */
async function refreshAvailability(): Promise<void> {
  const roots = document.querySelectorAll<HTMLElement>('[data-kit-id]');
  if (roots.length === 0) return;

  const repository = createRepository();
  const [kits, items, products] = await Promise.all([
    repository.listKits(),
    repository.listKitItems(),
    repository.listProducts(),
  ]);
  const kitsById = new Map(kits.map((kit) => [kit.id, kit]));

  roots.forEach((root) => {
    const kit = kitsById.get(root.dataset.kitId ?? '');
    if (!kit) return;
    const { available } = kitAvailability(kit, items, products);
    syncKitDetails(root, kit, kitRecipe(kit.id, items, products));
    root.dataset.available = String(available);
    root.querySelectorAll<HTMLElement>('[data-kit-badge]').forEach((badge) => {
      badge.textContent = availabilityLabel(available);
    });
    root.querySelectorAll<HTMLAnchorElement>('[data-needs-stock]').forEach((link) => {
      if (available) {
        link.removeAttribute('aria-disabled');
        link.removeAttribute('tabindex');
      } else {
        link.setAttribute('aria-disabled', 'true');
        link.setAttribute('tabindex', '-1');
      }
    });
  });
}

/** Disabled links stay in the DOM for screen readers but must not navigate. */
document.addEventListener('click', (event) => {
  const link = (event.target as Element | null)?.closest('a[aria-disabled="true"]');
  if (link) event.preventDefault();
});

refreshAvailability().catch(() => {
  /* Keep the static availability when storage or the repository fails. */
});
