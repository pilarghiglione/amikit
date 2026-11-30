import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  /** "sheet" fills the screen on mobile and docks to the right on desktop. */
  variant?: 'dialog' | 'sheet';
  children: ReactNode;
}

/**
 * Native <dialog> opened with showModal(): the browser traps focus, closes on
 * Escape and returns focus to the control that opened it. Children render only
 * while open, so every opening starts from fresh state.
 */
export function Modal({ open, onClose, labelledBy, variant = 'dialog', children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={variant === 'sheet' ? 'ad-dialog ad-sheet' : 'ad-dialog'}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {open ? children : null}
    </dialog>
  );
}

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  confirmLabel: string;
  cancelLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onClose: () => void;
  children: ReactNode;
}

export function ConfirmDialog({ open, title, confirmLabel, cancelLabel = 'Volver', busy, onConfirm, onClose, children }: ConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="confirm-title">
      <div className="ad-dialog-body">
        <h2 id="confirm-title">{title}</h2>
        <div>{children}</div>
        <div className="ad-dialog-actions">
          <button type="button" className="ad-btn" onClick={onClose} autoFocus>
            {cancelLabel}
          </button>
          <button type="button" className="ad-btn" data-kind="danger-solid" onClick={onConfirm} disabled={busy} aria-busy={busy || undefined}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </Modal>
  );
}
