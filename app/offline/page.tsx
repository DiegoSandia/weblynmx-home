import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sin conexión',
  robots: { index: false, follow: false },
};

const WA = 'https://wa.me/525541426190';

export default function OfflinePage() {
  return (
    <main className="offline">
      <img src="/icons/icon-192.png" alt="" width={72} height={72} className="offline-mark" />
      <h1 className="offline-title">
        Sin <span className="accent">conexión.</span>
      </h1>
      <p className="offline-sub">
        No hay internet en este momento. En cuanto vuelva la señal, esta página se
        carga sola — o escríbenos directo por WhatsApp.
      </p>
      <a href={WA} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
        Escribir por WhatsApp <span className="arrow">→</span>
      </a>
      <Link href="/" className="offline-retry">
        Reintentar
      </Link>
    </main>
  );
}
