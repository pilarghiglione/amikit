import { useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { ADMIN_DEMO_PIN } from '../../config';

const SESSION_KEY = 'amikit:admin-unlocked';

function readUnlocked(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * DEMO ONLY gate. The PIN lives in client code (src/config.ts), so this only
 * keeps casual visitors out of the demo panel; it is not authentication.
 */
export function AdminGate({ children }: { children: ReactNode }) {
  const [state, setState] = useState<'checking' | 'locked' | 'open'>('checking');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setState(readUnlocked() ? 'open' : 'locked');
  }, []);

  if (state === 'checking') return <p className="ad-wrap ad-loading">Cargando…</p>;
  if (state === 'open') return <>{children}</>;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (pin.trim() === ADMIN_DEMO_PIN) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Without session storage the gate just asks again on the next page.
      }
      setState('open');
    } else {
      setError('Ese PIN no es el correcto. Probá de nuevo.');
      setPin('');
    }
  };

  return (
    <form className="gate" onSubmit={submit} noValidate>
      <h1>Entrar al panel</h1>
      <p className="ad-hint">
        Panel de demostración. El PIN de la demo es <strong>{ADMIN_DEMO_PIN}</strong>. No es un acceso real.
      </p>
      <div className="ad-field">
        <label htmlFor="admin-pin">PIN</label>
        <input
          id="admin-pin"
          className="ad-input"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          autoFocus
          value={pin}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'admin-pin-error' : undefined}
          onChange={(e) => setPin(e.target.value)}
        />
        <p id="admin-pin-error" className="ad-error" role="alert">
          {error}
        </p>
      </div>
      <button type="submit" className="ad-btn" data-kind="primary">
        Entrar
      </button>
    </form>
  );
}
