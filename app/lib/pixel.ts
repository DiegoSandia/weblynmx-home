type Fbq = (...args: unknown[]) => void;

export function trackPixel(event: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const fbq = (window as Window & { fbq?: Fbq }).fbq;
  if (fbq) fbq('track', event, params);
}
