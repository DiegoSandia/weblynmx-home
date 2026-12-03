import type { Metadata } from 'next';
import Nav from '../components/Nav';
import GuiaPaquetesSection from '../components/GuiaPaquetesSection';
import Footer from '../components/Footer';
import Cursor from '../components/Cursor';
import RevealObserver from '../components/RevealObserver';

export const metadata: Metadata = {
  title: 'Paquetes',
  description: 'Te recomendamos la ruta correcta según tu negocio: soluciones claras por objetivo — vender más, fortalecer tu marca, lanzar rápido o construir autoridad digital.',
  alternates: { canonical: '/paquetes' },
};

export default function PaquetesPage() {
  return (
    <>
      <Cursor />
      <RevealObserver />
      <Nav />
      <main style={{ paddingTop: '5rem' }}>
        <GuiaPaquetesSection />
      </main>
      <Footer />
    </>
  );
}
