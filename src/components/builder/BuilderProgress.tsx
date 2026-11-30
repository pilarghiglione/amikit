import { CheckIcon } from './icons';

interface Props {
  units: number;
  boxOpen?: boolean;
  onOpenBox?: () => void;
}

/**
 * 3-stage progress indicator for the AmiKit custom kit builder:
 * 1. Elegí productos (active initially, completed when units > 0)
 * 2. Revisá tu caja (highlights when units > 0 or box open)
 * 3. Confirmá por WhatsApp (upcoming final step)
 */
export function BuilderProgress({ units, boxOpen, onOpenBox }: Props) {
  const hasItems = units > 0;

  return (
    <nav className="builder-progress" aria-label="Etapas de armado del kit">
      <ol className="builder-progress-steps">
        {/* Step 1 */}
        <li
          className={`builder-step-item ${hasItems ? 'is-complete' : 'is-current'}`}
          aria-current={!hasItems ? 'step' : undefined}
        >
          <span className="builder-step-badge" aria-hidden="true">
            {hasItems ? <CheckIcon /> : '1'}
          </span>
          <div className="builder-step-text">
            <span className="builder-step-num-label">Etapa 1</span>
            <span className="builder-step-name">Elegí productos</span>
          </div>
        </li>

        {/* Connector Line */}
        <li className={`builder-step-divider ${hasItems ? 'is-reached' : ''}`} aria-hidden="true" />

        {/* Step 2 */}
        <li
          className={`builder-step-item ${hasItems ? 'is-current' : 'is-upcoming'} ${boxOpen ? 'is-open' : ''}`}
          aria-current={hasItems ? 'step' : undefined}
        >
          {hasItems && onOpenBox ? (
            <button
              type="button"
              className="builder-step-action"
              onClick={onOpenBox}
              aria-label={`Revisá tu caja con ${units} ${units === 1 ? 'producto' : 'productos'}`}
            >
              <span className="builder-step-badge" aria-hidden="true">
                2
              </span>
              <div className="builder-step-text">
                <span className="builder-step-num-label">Etapa 2</span>
                <span className="builder-step-name">
                  Revisá tu caja
                  <span className="builder-step-count num">({units})</span>
                </span>
              </div>
            </button>
          ) : (
            <div className="builder-step-static">
              <span className="builder-step-badge" aria-hidden="true">
                2
              </span>
              <div className="builder-step-text">
                <span className="builder-step-num-label">Etapa 2</span>
                <span className="builder-step-name">Revisá tu caja</span>
              </div>
            </div>
          )}
        </li>

        {/* Connector Line */}
        <li className="builder-step-divider" aria-hidden="true" />

        {/* Step 3 */}
        <li className="builder-step-item is-upcoming">
          <div className="builder-step-static">
            <span className="builder-step-badge" aria-hidden="true">
              3
            </span>
            <div className="builder-step-text">
              <span className="builder-step-num-label">Etapa 3</span>
              <span className="builder-step-name">Confirmá por WhatsApp</span>
            </div>
          </div>
        </li>
      </ol>
    </nav>
  );
}
