import { useState } from 'react';
import { saveKitAction, saveProductAction } from '../../data/adminActions';
import {
  emptyKitForm,
  emptyProductForm,
  formatARS,
  kitAvailability,
  kitToForm,
  productAvailable,
  productPrice,
  productToForm,
  sortKitsBySize,
} from '../../domain';
import type { KitTemplate, Product } from '../../domain';
import { AdminGate } from './AdminGate';
import { KitForm, ProductForm } from './CatalogForms';
import { ConfirmDialog } from './Modal';
import { Live } from './ui';
import type { Notice } from './ui';
import { useAdminData } from './useAdminData';

type Editing = { kind: 'product'; id?: string } | { kind: 'kit'; id?: string } | null;

function Content() {
  const { repo, data, reload } = useAdminData();
  const [tab, setTab] = useState<'products' | 'kits'>('products');
  const [editing, setEditing] = useState<Editing>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!data) return <p className="ad-wrap ad-loading">Cargando…</p>;
  const { products, kits, kitItems } = data;
  const editingProduct = editing?.kind === 'product' && editing.id ? products.find((p) => p.id === editing.id) : undefined;
  const editingKit = editing?.kind === 'kit' && editing.id ? kits.find((k) => k.id === editing.id) : undefined;

  const done = async (text: string) => {
    await reload();
    setEditing(null);
    setNotice({ kind: 'ok', text });
  };

  const toggleProduct = async (product: Product) => {
    const result = await saveProductAction(repo, { ...productToForm(product), active: !product.active }, product.id, new Date().toISOString());
    await reload();
    setNotice(
      result.ok
        ? { kind: 'ok', text: `${product.name} ${product.active ? 'desactivado' : 'activado'}.` }
        : { kind: 'error', text: result.message },
    );
  };

  const toggleKit = async (kit: KitTemplate) => {
    const result = await saveKitAction(repo, { ...kitToForm(kit, kitItems), active: !kit.active }, kit.id);
    await reload();
    setNotice(
      result.ok ? { kind: 'ok', text: `Kit ${kit.name} ${kit.active ? 'desactivado' : 'activado'}.` } : { kind: 'error', text: result.message },
    );
  };

  const switchTab = (next: 'products' | 'kits') => {
    setTab(next);
    setEditing(null);
  };

  return (
    <div className="ad-wrap">
      <div className="ad-head">
        <h1>Catálogo</h1>
        <div className="ad-chips" role="group" aria-label="Sección">
          <button type="button" className="ad-chip" aria-pressed={tab === 'products'} onClick={() => switchTab('products')}>
            Productos <span className="num">{products.length}</span>
          </button>
          <button type="button" className="ad-chip" aria-pressed={tab === 'kits'} onClick={() => switchTab('kits')}>
            Kits <span className="num">{kits.length}</span>
          </button>
        </div>
      </div>

      <Live notice={notice} />

      <div className="cat-layout" data-editing={editing ? 'true' : 'false'}>
        <div className="cat-list">
          <div className="ad-head">
            <button type="button" className="ad-btn" data-kind="primary" onClick={() => setEditing({ kind: tab === 'products' ? 'product' : 'kit' })}>
              {tab === 'products' ? 'Nuevo producto' : 'Nuevo kit'}
            </button>
          </div>

          {tab === 'products' ? (
            <ul className="ad-list" aria-label="Productos">
              {products.map((product) => (
                <li key={product.id} className="ad-card cat-row" data-selected={editing?.kind === 'product' && editing.id === product.id}>
                  <div>
                    <h3>
                      {product.name}
                      {product.example && (
                        <span className="ad-badge" data-tone="info">
                          Ejemplo
                        </span>
                      )}
                      {!product.active && <span className="ad-badge">Inactivo</span>}
                    </h3>
                    <p className="meta">
                      {product.variants.length} {product.variants.length === 1 ? 'variante' : 'variantes'}
                      {product.variants.length > 0 && ` · ${formatARS(productPrice(product))}`} · {productAvailable(product)} disponibles
                    </p>
                  </div>
                  <div className="cat-row-actions">
                    <button type="button" className="ad-btn" aria-label={`Editar ${product.name}`} onClick={() => setEditing({ kind: 'product', id: product.id })}>
                      Editar
                    </button>
                    <button type="button" className="ad-btn" aria-label={`${product.active ? 'Desactivar' : 'Activar'} ${product.name}`} onClick={() => toggleProduct(product)}>
                      {product.active ? 'Desactivar' : 'Activar'}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="ad-list" aria-label="Kits">
              {sortKitsBySize(kits).map((kit) => {
                const available = kitAvailability(kit, kitItems, products).available;
                return (
                  <li key={kit.id} className="ad-card cat-row" data-selected={editing?.kind === 'kit' && editing.id === kit.id}>
                    <div>
                      <h3>
                        {kit.name}
                        <span className="ad-badge" data-tone="info">
                          {kit.size}
                        </span>
                        {!kit.active && <span className="ad-badge">Inactivo</span>}
                      </h3>
                      <p className="meta">
                        {formatARS(kit.price)} · {available ? 'Disponible hoy' : 'Sin stock hoy'}
                      </p>
                    </div>
                    <div className="cat-row-actions">
                      <button type="button" className="ad-btn" aria-label={`Editar kit ${kit.name}`} onClick={() => setEditing({ kind: 'kit', id: kit.id })}>
                        Editar
                      </button>
                      <button type="button" className="ad-btn" aria-label={`${kit.active ? 'Desactivar' : 'Activar'} kit ${kit.name}`} onClick={() => toggleKit(kit)}>
                        {kit.active ? 'Desactivar' : 'Activar'}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {editing?.kind === 'product' && (
          <ProductForm
            key={editing.id ?? 'new-product'}
            initial={editingProduct ? productToForm(editingProduct) : emptyProductForm()}
            existing={editingProduct}
            onCancel={() => setEditing(null)}
            onSave={async (values) => {
              const result = await saveProductAction(repo, values, editing.id, new Date().toISOString());
              if (result.ok) await done(`${values.name.trim()} guardado.`);
              return result;
            }}
          />
        )}
        {editing?.kind === 'kit' && (
          <KitForm
            key={editing.id ?? 'new-kit'}
            initial={editingKit ? kitToForm(editingKit, kitItems) : emptyKitForm()}
            existingName={editingKit?.name}
            products={products}
            onCancel={() => setEditing(null)}
            onSave={async (values) => {
              const result = await saveKitAction(repo, values, editing.id);
              if (result.ok) await done(`Kit ${values.name.trim()} guardado.`);
              return result;
            }}
          />
        )}
      </div>

      <section className="reset-box" aria-labelledby="reset-title">
        <h2 id="reset-title">Datos de ejemplo</h2>
        <p>
          Vuelve el catálogo, los kits y el stock al estado inicial de la demo. Se borran también los pedidos y el historial de este
          navegador.
        </p>
        <div>
          <button type="button" className="ad-btn" data-kind="danger" onClick={() => setConfirmReset(true)}>
            Restaurar datos de ejemplo
          </button>
        </div>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="¿Restaurar los datos de ejemplo?"
        confirmLabel="Sí, restaurar"
        onClose={() => setConfirmReset(false)}
        onConfirm={async () => {
          await repo.reset();
          setConfirmReset(false);
          setEditing(null);
          await reload();
          setNotice({ kind: 'ok', text: 'Listo: volvieron los datos de ejemplo.' });
        }}
      >
        <p>Perdés los cambios al catálogo, todos los pedidos y el historial de stock de este navegador. No se puede deshacer.</p>
      </ConfirmDialog>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <AdminGate>
      <Content />
    </AdminGate>
  );
}
