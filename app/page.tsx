import Nav from './components/Nav';
import Hero from './components/Hero';
import CaminosSection from './components/CaminosSection';
import ProblemaSection from './components/ProblemaSection';
import QueHacemosSection from './components/QueHacemosSection';
import TransformacionSection from './components/TransformacionSection';
import CasosSection from './components/CasosSection';
import GarantiasSection from './components/GarantiasSection';
import FAQSection from './components/FAQSection';
import CtaFinal from './components/CtaFinal';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import RevealObserver from './components/RevealObserver';
import type { Metadata } from 'next';
import { FAQ } from './lib/faq';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}
      />
      <Cursor />
      <RevealObserver />
      <Nav />
      <Hero />
      <CaminosSection />
      <ProblemaSection />
      <QueHacemosSection />
      <TransformacionSection />
      <CasosSection />
      <GarantiasSection />
      <FAQSection />
      <CtaFinal />
      <Footer />
    </>
  );
}
