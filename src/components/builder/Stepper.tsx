import { forwardRef } from 'react';
import { MinusIcon, PlusIcon } from './icons';

interface Props {
  /** Product name, used to build the accessible button labels. */
  name: string;
  quantity: number;
  max: number;
  onChange: (quantity: number) => void;
}

/** Quantity control: 44px+ targets, min 0, max = available stock. */
export const Stepper = forwardRef<HTMLButtonElement, Props>(function Stepper(
  { name, quantity, max, onChange },
  plusRef,
) {
  return (
    <div className="stepper" role="group" aria-label={`Cantidad de ${name}`}>
      <button
        type="button"
        className="stepper-btn"
        aria-label={`Quitar una unidad de ${name}`}
        onClick={() => onChange(quantity - 1)}
      >
        <MinusIcon />
      </button>
      <span className="stepper-qty num">
        {quantity}
      </span>
      <button
        type="button"
        className="stepper-btn"
        ref={plusRef}
        aria-label={`Sumar una unidad de ${name}`}
        // aria-disabled keeps keyboard focus on the button when the limit is reached.
        aria-disabled={quantity >= max ? 'true' : undefined}
        onClick={() => {
          if (quantity < max) onChange(quantity + 1);
        }}
      >
        <PlusIcon />
      </button>
    </div>
  );
});
