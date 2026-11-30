import { formatARS, productAvailable, productPrice } from '../../domain';
import type { CustomKitLine, Product } from '../../domain';
import { ChevronUpIcon, TrashIcon } from './icons';
import { Stepper } from './Stepper';
import { GiftBoxPreview } from './GiftBoxPreview';

interface Props {
  lines: CustomKitLine[];
  products: Map<string, Product>;
  units: number;
  total: number;
  open: boolean;
  onToggle: () => void;
  onChange: (productId: string, quantity: number) => void;
  onClear: () => void;
}

export const ORDER_HREF = '/pedido?source=custom';

function unitsText(units: number): string {
  return units === 1 ? '1 producto' : `${units} productos`;
}

/**
 * The customer's box.
 * Desktop: a sticky high-contrast panel beside the grid showing live fullness,
 * products, steppers, and order action.
 * Mobile: a floating bottom bar with count, total, toggle and order CTA,
 * expanding upward to review box contents.
 */
export function BoxPanel({ lines, products, units, total, open, onToggle, onChange, onClear }: Props) {
  const empty = lines.length === 0;
  const hasUnits = units > 0;

  return (
    <aside
      className="box"
      aria-label="Tu caja"
      data-open={open ? 'true' : undefined}
      data-empty={empty ? 'true' : undefined}
    >
      <div className="box-body" id="box-body">
        <div className="box-head">
          <div className="box-head-title">
            <h2>Tu caja</h2>
            {hasUnits && <span className="box-units-badge num">{unitsText(units)}</span>}
          </div>
          {!empty && (
            <button
              type="button"
              className="box-clear"
              onClick={onClear}
              aria-label="Vaciar todos los productos de la caja"
            >
              <TrashIcon />
              <span>Vaciar caja</span>
            </button>
          )}
        </div>

        {/* Gift Box Preview: shows the iconic yellow box with wave ribbon & fullness */}
        <GiftBoxPreview units={units} lines={lines} />

        {empty ? (
          <div className="box-empty">
            <p>Elegí productos del catálogo y los vas a ver acá listados con el total en tiempo real.</p>
          </div>
        ) : (
          <ul className="box-lines" aria-label="Productos en tu caja">
            {lines.map((line) => {
              const product = products.get(line.productId);
              if (!product) return null;
              const unit = productPrice(product);
              return (
                <li key={line.productId} className="box-line">
                  <div className="box-line-info">
                    <span className="box-line-name">{product.name}</span>
                    <span className="box-line-price num">
                      {formatARS(unit)} c/u · <strong className="num">{formatARS(unit * line.quantity)}</strong>
                    </span>
                  </div>
                  <div className="box-line-controls">
                    <Stepper
                      name={product.name}
                      quantity={line.quantity}
                      max={productAvailable(product)}
                      onChange={(q) => onChange(product.id, q)}
                    />
                    <button
                      type="button"
                      className="box-remove"
                      aria-label={`Sacar ${product.name} de la caja`}
                      onClick={() => onChange(product.id, 0)}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="box-bar">
        <button
          type="button"
          className="box-toggle"
          aria-expanded={open}
          aria-controls="box-body"
          onClick={onToggle}
        >
          <span className="box-toggle-text">
            <span className="box-count">{unitsText(units)}</span>
            <span className="box-total num">{formatARS(total)}</span>
          </span>
          <span className="box-chevron" data-open={open ? 'true' : undefined}>
            <ChevronUpIcon />
            <span className="visually-hidden">
              {open ? 'Ocultar detalle de la caja' : 'Ver detalle de la caja'}
            </span>
          </span>
        </button>

        <p className="box-desktop-total">
          <span>Total</span>
          <span className="box-total num">{formatARS(total)}</span>
        </p>
        <p className="box-note">
          Es la suma de los productos. El envío se coordina por WhatsApp.
        </p>

        <a
          className="box-cta"
          href={ORDER_HREF}
          aria-disabled={hasUnits ? undefined : 'true'}
          tabIndex={hasUnits ? undefined : -1}
          onClick={(event) => {
            if (!hasUnits) event.preventDefault();
          }}
        >
          Continuar con el pedido
        </a>
      </div>
    </aside>
  );
}
