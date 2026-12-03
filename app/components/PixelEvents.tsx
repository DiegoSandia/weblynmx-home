'use client';

import { useEffect } from 'react';
import { trackPixel } from '../lib/pixel';

export default function PixelEvents() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href*="wa.me/"]');
      if (link) trackPixel('Contact', { method: 'WhatsApp', source: 'link', page: location.pathname });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
