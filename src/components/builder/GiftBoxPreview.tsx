import type { CustomKitLine } from '../../domain';

interface Props {
  units: number;
  lines?: CustomKitLine[];
}

function getFullnessInfo(units: number) {
  if (units === 0) {
    return {
      label: 'Caja lista para llenar',
      hint: 'Sumá productos y mirá cómo se va llenando',
      pct: 0,
      badge: 'Vacía',
    };
  }
  if (units <= 2) {
    return {
      label: '¡Buen comienzo! (nivel Mini)',
      hint: 'Ya podés armar un lindo detalle',
      pct: 35,
      badge: 'Mini',
    };
  }
  if (units <= 4) {
    return {
      label: '¡Hermosa combinación! (nivel Medio)',
      hint: 'Nuestra combinación más elegida',
      pct: 70,
      badge: 'Medio',
    };
  }
  return {
    label: '¡Caja súper completa! (nivel Premium)',
    hint: 'Un regalo inolvidable con todo el mimo',
    pct: 100,
    badge: 'Premium',
  };
}

/**
 * Illustrated representation of the iconic AmiKit yellow gift box with the brand blue ribbon.
 * Dynamic states:
 * - Empty (units === 0): Open box with inviting viruta and gentle call to add items.
 * - With items (units > 0): Filled box with viruta, tissue, celebratory ribbon and fullness indicator.
 */
export function GiftBoxPreview({ units, lines }: Props) {
  const info = getFullnessInfo(units);
  const isEmpty = units === 0;

  return (
    <div className={`gift-box-preview ${isEmpty ? 'is-empty' : 'has-items'}`} aria-label="Visualización de tu caja de regalo">
      <div className="gift-box-art" aria-hidden="true">
        <svg
          viewBox="0 0 180 100"
          className="gift-box-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle glow / backdrop */}
          <ellipse cx="90" cy="88" rx="65" ry="8" fill="rgba(27, 26, 58, 0.08)" />

          {/* Yellow Box Body */}
          <rect
            x="45"
            y="42"
            width="90"
            height="46"
            rx="5"
            fill="#F5D90A"
            stroke="#1B1A3A"
            strokeWidth="2.5"
          />

          {/* Darker yellow base shadow */}
          <path
            d="M45 80 L135 80 L135 83 C135 85.76 132.76 88 130 88 L50 88 C47.24 88 45 85.76 45 83 Z"
            fill="#D9BD00"
          />

          {/* Brand Blue Ribbon Vertical Band */}
          <rect
            x="82"
            y="42"
            width="16"
            height="46"
            fill="#1F3FBF"
            stroke="#1B1A3A"
            strokeWidth="2"
          />

          {/* Wave ribbon detail on vertical band */}
          <path
            d="M84 55 Q90 52 96 55"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d="M84 68 Q90 65 96 68"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d="M84 81 Q90 78 96 81"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Box Interior / Opening Rim */}
          <ellipse
            cx="90"
            cy="42"
            rx="45"
            ry="11"
            fill="#1B1A3A"
            stroke="#1B1A3A"
            strokeWidth="2.5"
          />
          <ellipse cx="90" cy="42" rx="42" ry="9" fill="#2E2C55" />

          {isEmpty ? (
            /* Empty State: Viruta kraft lining inside and inviting open lid */
            <>
              {/* Kraft wood shavings bed */}
              <path
                d="M56 42 Q66 38 78 41 Q90 37 102 41 Q114 38 124 42"
                stroke="#EDE7D5"
                strokeWidth="2.5"
                strokeDasharray="3 2"
                strokeLinecap="round"
              />
              <path
                d="M62 44 Q75 40 88 43 Q102 39 118 44"
                stroke="#F4F0E4"
                strokeWidth="2"
                strokeDasharray="4 2"
                strokeLinecap="round"
              />

              {/* Tilted Open Lid to the left */}
              <g transform="translate(24, 18) rotate(-16)">
                <rect
                  x="0"
                  y="0"
                  width="54"
                  height="14"
                  rx="3"
                  fill="#F5D90A"
                  stroke="#1B1A3A"
                  strokeWidth="2"
                />
                <rect x="22" y="0" width="10" height="14" fill="#1F3FBF" />
              </g>

              {/* Gentle sparkles */}
              <text x="146" y="32" fontSize="16" fill="#1F3FBF" fontWeight="800">✦</text>
              <text x="24" y="68" fontSize="13" fill="#C0E64C" fontWeight="800">✦</text>
            </>
          ) : (
            /* Filled State: Plentiful viruta, gift goodies & big celebratory bow */
            <>
              {/* Fluffy Kraft wood shavings peeking out */}
              <path
                d="M52 40 Q62 30 74 38 Q84 28 96 36 Q108 26 120 36 Q128 30 132 40"
                fill="#EDE7D5"
                stroke="#D9BD00"
                strokeWidth="1.5"
              />
              <path
                d="M58 38 Q68 28 80 34 Q92 26 104 33 Q114 27 124 38"
                fill="#FBF8F0"
                stroke="#EDE7D5"
                strokeWidth="1"
              />

              {/* Tissue paper / goodies peek */}
              <path
                d="M64 36 C58 22 74 18 78 30 Z"
                fill="#E7EBF8"
                stroke="#1B1A3A"
                strokeWidth="1.5"
              />
              <path
                d="M102 34 C112 18 126 22 120 34 Z"
                fill="#C0E64C"
                stroke="#1B1A3A"
                strokeWidth="1.5"
              />
              {/* Product mini silhouette peek */}
              <rect
                x="82"
                y="18"
                width="16"
                height="22"
                rx="3"
                fill="#1F3FBF"
                stroke="#1B1A3A"
                strokeWidth="1.5"
              />
              <rect
                x="86"
                y="14"
                width="8"
                height="4"
                rx="1"
                fill="#F5D90A"
                stroke="#1B1A3A"
                strokeWidth="1"
              />

              {/* Big celebratory Brand Blue Ribbon Bow */}
              <path
                d="M90 32 C74 14 62 26 86 33 Z"
                fill="#1F3FBF"
                stroke="#1B1A3A"
                strokeWidth="2"
              />
              <path
                d="M90 32 C106 14 118 26 94 33 Z"
                fill="#1F3FBF"
                stroke="#1B1A3A"
                strokeWidth="2"
              />
              {/* Center knot in Lime */}
              <circle cx="90" cy="33" r="4" fill="#C0E64C" stroke="#1B1A3A" strokeWidth="1.5" />

              {/* Floating celebration confetti / sparkles */}
              <text x="148" y="24" fontSize="18" fill="#F5D90A" stroke="#1B1A3A" strokeWidth="0.5">✦</text>
              <text x="156" y="46" fontSize="13" fill="#C0E64C">✦</text>
              <text x="18" y="34" fontSize="16" fill="#1F3FBF">✦</text>
              <circle cx="34" cy="52" r="2.5" fill="#C0E64C" />
              <circle cx="144" cy="62" r="2" fill="#1F3FBF" />
            </>
          )}
        </svg>
      </div>

      <div className="gift-box-meta">
        <div className="gift-box-status-line">
          <span className="gift-box-title">{info.label}</span>
          {!isEmpty && (
            <span className="gift-box-pill num">
              {units} {units === 1 ? 'producto' : 'productos'}
            </span>
          )}
        </div>
        <p className="gift-box-hint">{info.hint}</p>

        {!isEmpty && (
          <div
            className="gift-box-meter"
            role="progressbar"
            aria-valuenow={Math.min(units, 6)}
            aria-valuemin={0}
            aria-valuemax={6}
            aria-label="Llenado de la caja"
          >
            <div className="gift-box-meter-track">
              <div
                className="gift-box-meter-bar"
                style={{ width: `${info.pct}%` }}
              />
            </div>
            <div className="gift-box-meter-labels" aria-hidden="true">
              <span className={units >= 1 ? 'is-reached' : ''}>Mini (1-2)</span>
              <span className={units >= 3 ? 'is-reached' : ''}>Medio (3-4)</span>
              <span className={units >= 5 ? 'is-reached' : ''}>Premium (5+)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
