import Nav from './components/Nav';
import Hero from './components/Hero';
import CaminosSection from './components/CaminosSection';
import ProblemaSection from './components/ProblemaSection';
import QueHacemosSection from './components/QueHacemosSection';
import TransformacionSection from './components/TransformacionSection';
import CasosSection from './components/CasosSection';
import TestimonialsSection from './components/TestimonialsSection';
import GarantiasSection from './components/GarantiasSection';
import FAQSection from './components/FAQSection';
import CtaFinal from './components/CtaFinal';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import RevealObserver from './components/RevealObserver';

export default function Home() {
  return (
    <>
      <Cursor />
      <RevealObserver />
      <Nav />
      <Hero />
      <CaminosSection />
      <ProblemaSection />
      <QueHacemosSection />
      <TransformacionSection />
      <CasosSection />
      <TestimonialsSection />
      <GarantiasSection />
      <FAQSection />
      <CtaFinal />
      <Footer />
    </>
  );
}
