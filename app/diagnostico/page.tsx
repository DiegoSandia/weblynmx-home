import type { Metadata } from 'next';
import Link from 'next/link';
import Cursor from '../components/Cursor';
import RevealObserver from '../components/RevealObserver';
import DiagnosticoRapidoForm from '../components/DiagnosticoRapidoForm';

export const metadata: Metadata = {
  title: 'Diagnóstico gratuito',
  description:
    'Analizamos tu negocio y tu presencia digital actual para recomendarte exactamente qué necesitas. Gratis, personalizado, sin compromiso.',
  alternates: { canonical: '/diagnostico' },
};

const VALUE_CARDS = [
  {
    icon: '◈',
    title: 'Diagnóstico gratuito',
    text: 'Analizamos tu presencia digital actual, redes, branding y comunicación para detectar áreas de mejora.',
  },
  {
    icon: '◎',
    title: 'Recomendación personalizada',
    text: 'Te recomendamos el paquete más adecuado según el momento real de tu negocio y tus objetivos.',
  },
  {
    icon: '◇',
    title: 'Precio especial',
    text: 'Junto con la recomendación, recibes una propuesta personalizada con precio preferencial exclusivo para quienes hacen el diagnóstico.',
  },
];

const WHAT_YOU_GET = [
  'Recomendación personalizada para tu negocio',
  'Qué necesita mejorar tu presencia digital',
  'Qué paquete te conviene y por qué',
  'Estimación de inversión según tu caso',
  'Posibles siguientes pasos concretos',
  'Respuesta directa del equipo WeblynMX',
];

export default function DiagnosticoPage() {
  return (
    <>
      <Cursor />
      <RevealObserver />

      {/* Top bar */}
      <div className="dgp-topbar">
        <a href="/" className="dgp-topbar-logo">
          <img src="/icono-96.webp" alt="WeblynMX" className="dgp-topbar-icon" width={96} height={96} />
          <span>WeblynMX</span>
        </a>
        <a href="/" className="dgp-topbar-back">← Volver al inicio</a>
      </div>

      <section className="dqf-hero">
        <div className="dqf-hero-copy">
          <span className="eyebrow dgp-eyebrow">Diagnóstico gratuito</span>
          <h1 className="dgp-hero-title dqf-hero-title">
            Descubre qué necesita tu <span className="accent">presencia digital.</span>
          </h1>
          <p className="dgp-hero-sub dqf-hero-sub">
            No se trata de venderte el paquete más caro. Revisamos tu negocio y tu presencia
            actual, y te decimos qué conviene mejorar, en qué orden y cuánto cuesta.
          </p>
          <ul className="dgp-wyr-list dqf-wyr">
            {WHAT_YOU_GET.map((item) => (
              <li key={item} className="dgp-wyr-item">
                <span className="dgp-wyr-check">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <DiagnosticoRapidoForm />
      </section>

      <main className="dgp-main">

        {/* ── VALUE CARDS ──────────────────────────── */}
        <section className="dgp-values reveal">
          {VALUE_CARDS.map((c, i) => (
            <div
              className="dgp-value-card"
              key={c.title}
              style={{ ['--card-delay' as string]: `${i * 0.1}s` }}
            >
              <span className="dgp-value-icon">{c.icon}</span>
              <h3 className="dgp-value-title">{c.title}</h3>
              <p className="dgp-value-text">{c.text}</p>
            </div>
          ))}
        </section>

        {/* ── ELEGIR FORMULARIO ────────────────────── */}
        <section id="elegir" className="dgp-forms-section reveal" style={{ ['--reveal-delay' as string]: '.05s' }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Opcional · 5 minutos</span>
          <h2 className="dgp-forms-title">
            ¿Prefieres un diagnóstico<br />
            más <span className="accent">detallado?</span>
          </h2>
          <p className="dgp-microcopy" style={{ marginBottom: '2rem' }}>
            Si quieres darnos más contexto desde el inicio, elige el que describe mejor tu situación.
          </p>

          <div className="dgp-hub-grid">
            <Link href="/diagnostico-marca" className="dgp-hub-card">
              <div className="dgp-hub-card-accent" />
              <span className="dgp-hub-icon">✦</span>
              <h3 className="dgp-hub-card-title">Diagnóstico de Marca</h3>
              <p className="dgp-hub-card-desc">
                Para negocios que quieren mejorar su imagen, lanzar su marca o transmitir una percepción más premium.
              </p>
              <ul className="dgp-hub-tags">
                <li>Branding</li>
                <li>Identidad visual</li>
                <li>Posicionamiento</li>
              </ul>
              <span className="dgp-hub-cta">Comenzar <span className="arrow">→</span></span>
            </Link>

            <Link href="/diagnostico-conversion" className="dgp-hub-card">
              <div className="dgp-hub-card-accent" />
              <span className="dgp-hub-icon">◈</span>
              <h3 className="dgp-hub-card-title">Diagnóstico de Conversión</h3>
              <p className="dgp-hub-card-desc">
                Para negocios con tráfico o anuncios que no están convirtiendo en ventas, leads o clientes.
              </p>
              <ul className="dgp-hub-tags">
                <li>Conversión</li>
                <li>Funnel</li>
                <li>Anuncios</li>
              </ul>
              <span className="dgp-hub-cta">Comenzar <span className="arrow">→</span></span>
            </Link>
          </div>

          <p className="dgp-microcopy">
            Las recomendaciones son revisadas personalmente por el equipo de WeblynMX.
          </p>
        </section>

        {/* ── FINAL CTA ────────────────────────────── */}
        <section className="dgp-final reveal" style={{ ['--reveal-delay' as string]: '.05s' }}>
          <div className="dgp-final-glow" aria-hidden="true" />
          <h2 className="dgp-final-title">
            Tu negocio ya existe.<br />
            La pregunta es si tu presencia digital<br />
            refleja realmente su <span className="accent">valor.</span>
          </h2>
          <div className="dgp-final-btns">
            <a href="#formulario" className="btn btn-primary magnetic">
              Pedir mi diagnóstico gratis <span className="arrow">→</span>
            </a>
            <Link href="/paquetes" className="btn btn-outline magnetic">
              Ver paquetes
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}
