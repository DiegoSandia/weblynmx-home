import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Diagnóstico de conversión gratuito',
  description:
    'Descubre por qué tus visitas no se convierten en mensajes, citas o cotizaciones. Responde 4 pasos y recibe una recomendación concreta. Gratis y sin compromiso.',
  alternates: { canonical: '/diagnostico-conversion' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
