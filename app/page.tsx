import Nav from './components/Nav';
import Hero from './components/Hero';
import CaminosSection from './components/CaminosSection';
import ValorSection from './components/ValorSection';
import TransformacionSection from './components/TransformacionSection';
import CasosSection from './components/CasosSection';
import FounderQuote from './components/FounderQuote';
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
      <TransformacionSection />
      <CaminosSection />
      <ValorSection />
      <CasosSection />
      <FounderQuote />
      <FAQSection />
      <CtaFinal />
      <Footer />
    </>
  );
}
