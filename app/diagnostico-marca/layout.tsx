import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Diagnóstico de marca gratuito',
  description:
    'Cuéntanos sobre tu negocio en 4 pasos y te decimos qué conviene mejorar en tu imagen y presencia digital, en qué orden y cuánto cuesta. Gratis y sin compromiso.',
  alternates: { canonical: '/diagnostico-marca' },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
