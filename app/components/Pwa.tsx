'use client';

import { useEffect, useState } from 'react';
import { trackPixel } from '../lib/pixel';

/** Cualquier parte del sitio puede pedir el instalador (p. ej. el footer). */
export const OPEN_INSTALL = 'weblynmx:install';
export function openInstall() {
  window.dispatchEvent(new Event(OPEN_INSTALL));
}

type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

const SNOOZE_KEY = 'weblynmx_install_snooze';
const SNOOZE_DAYS = 14;
const DELAY_MS = 20_000;

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isIos() {
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

function snoozed() {
  try {
    return Date.now() < Number(localStorage.getItem(SNOOZE_KEY) || 0);
  } catch {
    return false;
  }
}

export default function Pwa() {
  const [deferred, setDeferred] = useState<InstallEvent | null>(null);
  const [mode, setMode] = useState<'hidden' | 'android' | 'ios'>('hidden');

  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    if (isStandalone()) return;

    let captured: InstallEvent | null = null;

    const onPrompt = (e: Event) => {
      e.preventDefault();
      captured = e as InstallEvent;
      setDeferred(captured);
    };
    const onInstalled = () => {
      setMode('hidden');
      trackPixel('Lead', { content_name: 'App instalada' });
    };
    const onOpen = () => setMode(captured ? 'android' : isIos() ? 'ios' : 'android');

    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    window.addEventListener(OPEN_INSTALL, onOpen);

    // Se ofrece una vez en celular, después de que ya recorrieron el sitio un rato.
    const mobile = window.matchMedia('(max-width: 900px)').matches;
    const timer = window.setTimeout(() => {
      if (!mobile || snoozed()) return;
      if (captured) setMode('android');
      else if (isIos()) setMode('ios');
    }, DELAY_MS);

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      window.removeEventListener(OPEN_INSTALL, onOpen);
      window.clearTimeout(timer);
    };
  }, []);

  function close() {
    setMode('hidden');
    try {
      localStorage.setItem(SNOOZE_KEY, String(Date.now() + SNOOZE_DAYS * 86_400_000));
    } catch {}
  }

  async function install() {
    if (!deferred) return;
    trackPixel('Lead', { content_name: 'Instalar app' });
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    if (outcome === 'accepted') setMode('hidden');
    setDeferred(null);
  }

  if (mode === 'hidden') return null;

  return (
    <div className="install" role="dialog" aria-labelledby="install-title">
      <button type="button" className="install-x" onClick={close} aria-label="Cerrar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      <img src="/icons/icon-192.png" alt="" width={52} height={52} className="install-icon" />

      <div className="install-copy">
        <strong id="install-title">Lleva WeblynMX en tu celular</strong>
        {mode === 'android' && deferred ? (
          <span>Tu diagnóstico, paquetes y contacto directo a un toque.</span>
        ) : mode === 'ios' ? (
          <span>
            Toca <b>Compartir</b> <span aria-hidden="true">⎋</span> y luego{' '}
            <b>&ldquo;Agregar a inicio&rdquo;</b>.
          </span>
        ) : (
          <span>
            Abre el menú de tu navegador y elige <b>&ldquo;Instalar app&rdquo;</b> o{' '}
            <b>&ldquo;Agregar a pantalla de inicio&rdquo;</b>.
          </span>
        )}
      </div>

      {mode === 'android' && deferred && (
        <button type="button" className="btn btn-primary install-btn" onClick={install}>
          Instalar
        </button>
      )}
    </div>
  );
}
