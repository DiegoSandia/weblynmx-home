'use client';

import { motion, useReducedMotion } from 'framer-motion';

const SERVICIOS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M3 9h18" />
        <path d="M8 21h8" />
        <path d="M12 18v3" />
      </svg>
    ),
    title: 'Sitios web premium',
    body: 'Landing pages, sitios multi-página y e-commerce diseñados a la medida. Nada de plantillas genéricas.',
    items: ['Diseño 100% personalizado', 'Optimizado para celular', 'Carga ultra rápida'],
    price: 'Desde $6,500 MXN',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a14 14 0 0 1 0 18" />
        <path d="M12 3a14 14 0 0 0 0 18" />
        <path d="M3 12h18" />
      </svg>
    ),
    title: 'Identidad visual',
    body: 'Logo, paleta, tipografía y sistema visual completo. Una marca coherente en cada punto donde alguien te encuentra.',
    items: ['Logo y sistema visual', 'Branding digital coherente', 'Tarjeta y materiales'],
    price: 'Desde $8,000 MXN',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M14 7h7v7" />
      </svg>
    ),
    title: 'Sistemas de contacto',
    body: 'Copy claro, estructura que guía y rutas de contacto que funcionan: WhatsApp, formularios y seguimiento que no se pierde.',
    items: ['Copy orientado a negocio', 'Rutas de contacto claras', 'Seguimiento de cada mensaje'],
    price: 'Desde $4,500 MXN',
  },
];

export default function QueHacemosSection() {
  const reduce = useReducedMotion();

  return (
    <section className="qh-section" id="que-hacemos">
      <div className="section-wrap">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Cómo lo resolvemos</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Tres piezas. <span className="accent">Un objetivo:</span> una presencia digital a la altura de tu negocio.
          </h2>
          <p className="qh-subtitle">
            Hacemos que tu presencia digital refleje el nivel real de tu negocio y
            ayude a convertir más visitas en mensajes, citas o cotizaciones. Puedes
            empezar por una pieza o por el sistema completo.
          </p>
        </motion.div>

        <div className="qh-grid">
          {SERVICIOS.map((s, i) => (
            <motion.div
              className="qh-card glow-card"
              key={i}
              initial={reduce ? false : { opacity: 0, y: 50, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.75,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -10,
                      scale: 1.02,
                      transition: { type: 'spring', stiffness: 280, damping: 18 },
                    }
              }
            >
              {!reduce && (
                <motion.div
                  className="glow-card-aura"
                  aria-hidden="true"
                  animate={{ opacity: [0.25, 0.6, 0.25] }}
                  transition={{
                    duration: 4 + i * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.5,
                  }}
                />
              )}
              <div className="qh-icon glow-card-inner">{s.icon}</div>
              <h3 className="qh-card-title glow-card-inner">{s.title}</h3>
              <p className="qh-card-body glow-card-inner">{s.body}</p>
              <ul className="qh-list glow-card-inner">
                {s.items.map((it) => (
                  <li key={it} className="qh-item">
                    <span className="qh-check" aria-hidden="true">✓</span>
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="qh-footer"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          ¿Prefieres ver alcances y precios primero?{' '}
          <a href="/paquetes" className="qh-link">
            Explora las soluciones →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
