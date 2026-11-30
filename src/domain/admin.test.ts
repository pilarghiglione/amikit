import { describe, expect, it } from 'vitest';
import {
  PHOTO_MAX_CHARS,
  adjustStock,
  adminCounters,
  buildKit,
  buildProduct,
  emptyKitForm,
  emptyProductForm,
  kitToForm,
  productToForm,
  countByStatus,
  describeOrderError,
  filterOrders,
  isLowStock,
  isReserved,
  lowStockVariants,
  movementRows,
  relativeTime,
  slugify,
  sortOrders,
  suggestAssignments,
  uniqueId,
  validateAssignment,
  validateKitForm,
  validatePhotoRef,
  validateProductForm,
} from './admin';
import { product, variant } from './fixtures';
import type { Order, Product, StockMovement } from './types';

const NOW = '2026-11-30T12:00:00.000Z';

function order(id: string, status: Order['status'], over: Partial<Order> = {}): Order {
  return {
    id,
    code: `AK-${id.toUpperCase()}`,
    status,
    kind: 'custom',
    customerName: 'Sofía Pérez',
    fulfillment: 'pickup',
    paymentMethod: 'cash',
    items: [],
    total: 0,
    createdAt: '2026-11-30T10:00:00.000Z',
    ...over,
  };
}

function catalog(): Product[] {
  return [
    product('balm', [variant('balm-a', 'balm', 5, 1), variant('balm-b', 'balm', 9, 0), variant('balm-c', 'balm', 2, 0)], 'Bálsamo'),
    product('cream', [variant('cream-a', 'cream', 3, 3)], 'Crema'),
  ];
}

describe('order filtering and sorting', () => {
  const orders = [
    order('a', 'Pending', { createdAt: '2026-11-30T09:00:00.000Z' }),
    order('b', 'Confirmed', { customerName: 'Mateo Ríos', createdAt: '2026-11-30T11:00:00.000Z' }),
    order('c', 'Pending', { createdAt: '2026-11-30T10:30:00.000Z' }),
  ];

  it('filters by status and "all"', () => {
    expect(filterOrders(orders, { status: 'Pending' }).map((o) => o.id)).toEqual(['a', 'c']);
    expect(filterOrders(orders, { status: 'all' })).toHaveLength(3);
  });

  it('matches code and customer name ignoring case and accents', () => {
    expect(filterOrders(orders, { status: 'all', query: 'mateo rios' }).map((o) => o.id)).toEqual(['b']);
    expect(filterOrders(orders, { status: 'all', query: 'ak-c' }).map((o) => o.id)).toEqual(['c']);
    expect(filterOrders(orders, { status: 'all', query: '  ' })).toHaveLength(3);
  });

  it('sorts newest first without mutating the input', () => {
    const sorted = sortOrders(orders);
    expect(sorted.map((o) => o.id)).toEqual(['b', 'c', 'a']);
    expect(orders.map((o) => o.id)).toEqual(['a', 'b', 'c']);
  });

  it('counts orders per status, including empty ones', () => {
    expect(countByStatus(orders)).toEqual({ Pending: 2, Confirmed: 1, Assembled: 0, Delivered: 0, Cancelled: 0 });
  });

  it('flags only confirmed and assembled orders as reserved', () => {
    expect(isReserved(order('x', 'Confirmed'))).toBe(true);
    expect(isReserved(order('x', 'Assembled'))).toBe(true);
    expect(isReserved(order('x', 'Pending'))).toBe(false);
    expect(isReserved(order('x', 'Delivered'))).toBe(false);
    expect(isReserved(order('x', 'Cancelled'))).toBe(false);
  });
});

describe('low stock and counters', () => {
  it('is low when available is at or under the threshold', () => {
    expect(isLowStock(variant('v', 'p', 5, 2), 3)).toBe(true);
    expect(isLowStock(variant('v', 'p', 6, 2), 3)).toBe(false);
    expect(isLowStock(variant('v', 'p', 0, 0), 3)).toBe(true);
  });

  it('lists low variants of active products only', () => {
    const products = catalog();
    products.push({ ...product('old', [variant('old-a', 'old', 0)]), active: false });
    const ids = lowStockVariants(products, 3).map((e) => e.variant.id);
    expect(ids).toEqual(['balm-c', 'cream-a']);
  });

  it('builds the home counters', () => {
    const orders = [order('a', 'Pending'), order('b', 'Confirmed'), order('c', 'Confirmed'), order('d', 'Assembled')];
    expect(adminCounters(orders, catalog(), 3)).toEqual({ pending: 1, confirmed: 2, lowStock: 2 });
  });
});

describe('suggestAssignments', () => {
  it('uses one variant when it covers the whole quantity', () => {
    const [balm] = catalog();
    // balm-a has 4 available, balm-b 9, balm-c 2: first that covers 3 in listing order is balm-a.
    expect(suggestAssignments(3, balm!)).toEqual({ assignments: [{ variantId: 'balm-a', quantity: 3 }], shortfall: 0 });
  });

  it('splits across variants, biggest availability first, when none covers it', () => {
    const [balm] = catalog();
    const result = suggestAssignments(12, balm!);
    expect(result.assignments).toEqual([
      { variantId: 'balm-b', quantity: 9 },
      { variantId: 'balm-a', quantity: 3 },
    ]);
    expect(result.shortfall).toBe(0);
  });

  it('reports the shortfall and assigns what exists when stock is short', () => {
    const [balm] = catalog();
    const result = suggestAssignments(20, balm!);
    expect(result.shortfall).toBe(20 - (4 + 9 + 2));
    expect(result.assignments.reduce((s, a) => s + a.quantity, 0)).toBe(15);
  });

  it('suggests nothing for a product without available stock', () => {
    const cream = catalog()[1]!;
    expect(suggestAssignments(1, cream)).toEqual({ assignments: [], shortfall: 1 });
  });
});

describe('validateAssignment', () => {
  const balm = () => catalog()[0]!;

  it('accepts a valid split', () => {
    expect(
      validateAssignment(
        5,
        balm(),
        [
          { variantId: 'balm-a', quantity: 3 },
          { variantId: 'balm-b', quantity: 2 },
        ],
      ),
    ).toEqual([]);
  });

  it('reports a sum that does not match', () => {
    expect(validateAssignment(5, balm(), [{ variantId: 'balm-a', quantity: 3 }])).toEqual([
      { kind: 'sum_mismatch', expected: 5, actual: 3 },
    ]);
  });

  it('reports a variant asked beyond its available stock', () => {
    expect(validateAssignment(5, balm(), [{ variantId: 'balm-c', quantity: 5 }])).toContainEqual({
      kind: 'over_available',
      variantId: 'balm-c',
      available: 2,
      requested: 5,
    });
  });

  it('reports variants of another product and bad quantities', () => {
    const issues = validateAssignment(2, balm(), [
      { variantId: 'cream-a', quantity: 1 },
      { variantId: 'balm-a', quantity: 1.5 },
    ]);
    expect(issues).toContainEqual({ kind: 'unknown_variant', variantId: 'cream-a' });
    expect(issues).toContainEqual({ kind: 'invalid_quantity', variantId: 'balm-a' });
  });
});

describe('describeOrderError', () => {
  it('names the variant that ran short', () => {
    const text = describeOrderError('insufficient_stock', 'balm-c', catalog());
    expect(text).toContain('Bálsamo');
    expect(text).toContain('balm-c');
    expect(text).toContain('2');
  });

  it('covers the other errors with plain Spanish', () => {
    expect(describeOrderError('invalid_status', undefined, [])).toMatch(/estado/i);
    expect(describeOrderError('missing_assignment', 'balm', catalog())).toContain('Bálsamo');
  });
});

describe('adjustStock', () => {
  const meta = { note: 'Recuento', now: NOW, id: 'adj-1' };

  it('adds and subtracts, creating one movement with the reason', () => {
    const result = adjustStock(catalog(), 'balm-b', { mode: 'delta', amount: 3 }, meta);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.products[0]!.variants[1]!.stock).toBe(12);
    expect(result.movement).toEqual({
      id: 'adj-1',
      variantId: 'balm-b',
      reason: 'adjust',
      stockDelta: 3,
      reservedDelta: 0,
      timestamp: NOW,
      note: 'Recuento',
    });
  });

  it('sets an exact value and records the difference', () => {
    const result = adjustStock(catalog(), 'balm-b', { mode: 'set', value: 4 }, meta);
    expect(result.ok && result.movement.stockDelta).toBe(-5);
  });

  it('uses the load reason when asked', () => {
    const result = adjustStock(catalog(), 'balm-b', { mode: 'delta', amount: 2 }, { ...meta, reason: 'load' });
    expect(result.ok && result.movement.reason).toBe('load');
  });

  it('does not mutate the input', () => {
    const products = catalog();
    adjustStock(products, 'balm-b', { mode: 'delta', amount: 3 }, meta);
    expect(products[0]!.variants[1]!.stock).toBe(9);
  });

  it('refuses to go below the reserved units', () => {
    const result = adjustStock(catalog(), 'cream-a', { mode: 'delta', amount: -1 }, meta);
    expect(result).toEqual({ ok: false, error: 'below_reserved' });
  });

  it('refuses unknown variants, non integers, no-op changes and a missing reason', () => {
    expect(adjustStock(catalog(), 'nope', { mode: 'delta', amount: 1 }, meta)).toEqual({ ok: false, error: 'unknown_variant' });
    expect(adjustStock(catalog(), 'balm-b', { mode: 'delta', amount: 1.5 }, meta)).toEqual({ ok: false, error: 'invalid_amount' });
    expect(adjustStock(catalog(), 'balm-b', { mode: 'set', value: -1 }, meta)).toEqual({ ok: false, error: 'invalid_amount' });
    expect(adjustStock(catalog(), 'balm-b', { mode: 'set', value: 9 }, meta)).toEqual({ ok: false, error: 'no_change' });
    expect(adjustStock(catalog(), 'balm-b', { mode: 'delta', amount: 1 }, { ...meta, note: '  ' })).toEqual({
      ok: false,
      error: 'reason_required',
    });
  });
});

describe('movementRows', () => {
  it('joins names and order codes, newest first', () => {
    const movements: StockMovement[] = [
      { id: 'm1', variantId: 'balm-a', orderId: 'o1', reason: 'reserve', stockDelta: 0, reservedDelta: 2, timestamp: '2026-11-30T10:00:00.000Z' },
      { id: 'm2', variantId: 'gone', reason: 'adjust', stockDelta: 1, reservedDelta: 0, timestamp: '2026-11-30T11:00:00.000Z', note: 'Recuento' },
    ];
    const rows = movementRows(movements, catalog(), [order('o1', 'Confirmed')]);
    expect(rows.map((r) => r.id)).toEqual(['m2', 'm1']);
    expect(rows[1]).toMatchObject({ productName: 'Bálsamo', variantLabel: 'balm-a', orderCode: 'AK-O1', reasonLabel: 'Reserva' });
    expect(rows[0]).toMatchObject({ productName: 'Variante eliminada', note: 'Recuento' });
  });
});

describe('relativeTime', () => {
  const now = new Date(NOW);
  it('speaks in minutes, hours and days', () => {
    expect(relativeTime('2026-11-30T11:59:50.000Z', now)).toBe('hace un momento');
    expect(relativeTime('2026-11-30T11:55:00.000Z', now)).toBe('hace 5 min');
    expect(relativeTime('2026-11-30T09:00:00.000Z', now)).toBe('hace 3 h');
    expect(relativeTime('2026-11-28T12:00:00.000Z', now)).toBe('hace 2 días');
    expect(relativeTime('2026-11-29T11:00:00.000Z', now)).toBe('hace 1 día');
  });
  it('falls back to the date after a week', () => {
    expect(relativeTime('2026-10-01T12:00:00.000Z', now)).toBe('1/10/2026');
  });
});

describe('ids', () => {
  it('slugifies accents and symbols', () => {
    expect(slugify('Crema de Manos ¡Nueva!')).toBe('crema-de-manos-nueva');
    expect(slugify('***')).toBe('item');
  });
  it('adds a numeric suffix when taken', () => {
    expect(uniqueId('crema', new Set(['crema', 'crema-2']))).toBe('crema-3');
    expect(uniqueId('crema', new Set())).toBe('crema');
  });
});

describe('validatePhotoRef', () => {
  it('accepts empty, site paths, https URLs and small data URLs', () => {
    expect(validatePhotoRef('')).toBeUndefined();
    expect(validatePhotoRef('/img/foto.jpg')).toBeUndefined();
    expect(validatePhotoRef('https://example.com/a.jpg')).toBeUndefined();
    expect(validatePhotoRef('data:image/jpeg;base64,AAAA')).toBeUndefined();
  });
  it('rejects other schemes and oversized data URLs', () => {
    expect(validatePhotoRef('javascript:alert(1)')).toBeDefined();
    expect(validatePhotoRef('foto.jpg')).toBeDefined();
    expect(validatePhotoRef('data:image/jpeg;base64,' + 'A'.repeat(PHOTO_MAX_CHARS))).toMatch(/pesa/i);
  });
});

describe('product form', () => {
  const valid = {
    name: 'Jabón de avena',
    description: '',
    active: true,
    photo: '',
    variants: [
      { label: 'Avena', price: '3500', stock: '10', photo: '' },
      { label: 'Miel', price: '3500', stock: '0', photo: '' },
    ],
  };

  it('accepts a complete form', () => {
    expect(validateProductForm(valid)).toEqual({ ok: true });
  });

  it('reports each problem under its field key', () => {
    const result = validateProductForm({
      ...valid,
      name: ' ',
      photo: 'foto.jpg',
      variants: [
        { label: '', price: '0', stock: '-1', photo: '' },
        { label: 'Ok', price: 'abc', stock: '1.5', photo: '' },
        { label: 'ok', price: '100', stock: '1', photo: '' },
      ],
    });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors).sort()).toEqual(
      [
        'name',
        'photo',
        'variants.0.label',
        'variants.0.price',
        'variants.0.stock',
        'variants.1.price',
        'variants.1.stock',
        'variants.2.label',
      ].sort(),
    );
  });

  it('needs at least one variant', () => {
    const result = validateProductForm({ ...valid, variants: [] });
    expect(!result.ok && result.errors.variants).toBeDefined();
  });

  it('does not validate stock of existing variants (it is edited from Stock)', () => {
    const result = validateProductForm({
      ...valid,
      variants: [{ id: 'old', label: 'Avena', price: '3500', stock: 'x', photo: '' }],
    });
    expect(result).toEqual({ ok: true });
  });

  it('builds a new product with unique ids and initial loads', () => {
    const { product: built, loaded } = buildProduct(valid, undefined, new Set(['jabon-de-avena']));
    expect(built.id).toBe('jabon-de-avena-2');
    expect(built.example).toBeUndefined();
    expect(built.variants.map((v) => [v.id, v.label, v.stock, v.reserved, v.price])).toEqual([
      ['jabon-de-avena-2-avena', 'Avena', 10, 0, 3500],
      ['jabon-de-avena-2-miel', 'Miel', 0, 0, 3500],
    ]);
    expect(loaded).toEqual([{ variantId: 'jabon-de-avena-2-avena', quantity: 10 }]);
  });

  it('edits keep stock and reserved of existing variants', () => {
    const existing = catalog()[0]!;
    const { product: built, loaded } = buildProduct(
      {
        name: 'Bálsamo nuevo',
        description: 'Suave',
        active: false,
        photo: '/img/x.jpg',
        variants: [
          { id: 'balm-a', label: 'Coco', price: '3200', stock: '999', photo: '' },
          { label: 'Menta', price: '3200', stock: '4', photo: '' },
        ],
      },
      existing,
      new Set(),
    );
    expect(built.id).toBe('balm');
    expect(built.active).toBe(false);
    expect(built.variants[0]).toMatchObject({ id: 'balm-a', label: 'Coco', price: 3200, stock: 5, reserved: 1 });
    expect(built.variants[1]).toMatchObject({ label: 'Menta', stock: 4, reserved: 0 });
    expect(loaded).toHaveLength(1);
  });
});

describe('kit form', () => {
  const products = catalog();
  const valid = {
    name: 'Kit Dulce',
    size: 'Mini',
    price: '9000',
    active: true,
    season: '',
    description: '',
    items: [
      { productId: 'balm', quantity: '2' },
      { productId: 'cream', quantity: '1' },
    ],
  };

  it('accepts a complete form', () => {
    expect(validateKitForm(valid, products)).toEqual({ ok: true });
  });

  it('reports field problems', () => {
    const result = validateKitForm(
      {
        ...valid,
        name: '',
        size: 'Gigante',
        price: '-5',
        items: [
          { productId: 'balm', quantity: '0' },
          { productId: 'balm', quantity: '1' },
          { productId: 'ghost', quantity: '1' },
        ],
      },
      products,
    );
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors).sort()).toEqual(
      ['name', 'size', 'price', 'items.0.quantity', 'items.1.productId', 'items.2.productId'].sort(),
    );
  });

  it('needs at least one recipe line', () => {
    const result = validateKitForm({ ...valid, items: [] }, products);
    expect(!result.ok && result.errors.items).toBeDefined();
  });

  it('builds a kit template and its recipe', () => {
    const { kit, items } = buildKit(valid, undefined, new Set(['kit-dulce']));
    expect(kit).toMatchObject({ id: 'kit-dulce-2', name: 'Kit Dulce', size: 'Mini', price: 9000, active: true });
    expect(kit.season).toBeUndefined();
    expect(items).toEqual([
      { kitId: 'kit-dulce-2', productId: 'balm', quantity: 2 },
      { kitId: 'kit-dulce-2', productId: 'cream', quantity: 1 },
    ]);
  });

  it('keeps the id and extra fields when editing', () => {
    const existing = { id: 'mini-1', name: 'Viejo', size: 'Mini', price: 1, active: true, maxUnits: 5 };
    const { kit } = buildKit({ ...valid, season: 'Navidad' }, existing, new Set());
    expect(kit).toMatchObject({ id: 'mini-1', maxUnits: 5, season: 'Navidad', name: 'Kit Dulce' });
  });
});

describe('form value helpers', () => {
  it('starts a product form with one empty variant', () => {
    expect(emptyProductForm()).toEqual({
      name: '',
      description: '',
      active: true,
      photo: '',
      variants: [{ label: '', price: '', stock: '0', photo: '' }],
    });
  });

  it('turns a product into form values, keeping variant ids', () => {
    const form = productToForm({ ...catalog()[0]!, description: 'Suave', photo: '/img/b.jpg' });
    expect(form).toMatchObject({ name: 'Bálsamo', description: 'Suave', photo: '/img/b.jpg', active: true });
    expect(form.variants[0]).toEqual({ id: 'balm-a', label: 'balm-a', price: '5000', stock: '5', photo: '' });
  });

  it('turns a kit and its recipe into form values', () => {
    const form = kitToForm(
      { id: 'k', name: 'Kit', size: 'Medio', price: 9000, active: false, season: 'Navidad' },
      [
        { kitId: 'k', productId: 'balm', quantity: 2 },
        { kitId: 'other', productId: 'cream', quantity: 1 },
      ],
    );
    expect(form).toEqual({
      name: 'Kit',
      size: 'Medio',
      price: '9000',
      active: false,
      season: 'Navidad',
      description: '',
      items: [{ productId: 'balm', quantity: '2' }],
    });
    expect(emptyKitForm().items).toEqual([]);
  });
});
