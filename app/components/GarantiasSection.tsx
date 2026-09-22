'use client';

import { motion, useReducedMotion } from 'framer-motion';

const GARANTIAS = [
  {
    title: 'Entrega en tiempo o reembolso',
    body: 'Primera versión lista en 7-14 días según el paquete. Si no cumplimos el plazo acordado, te devolvemos el 100% del anticipo. Sin letras chiquitas.',
    badge: 'Plazo garantizado',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: 'Revisiones ilimitadas',
    body: 'No cobramos extra por cambios. Iteramos hasta que el resultado refleje exactamente cómo quieres que te perciban tus clientes. Sin sorpresas en la factura.',
    badge: 'Hasta el último detalle',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a9 9 0 1 1-3-6.7" />
        <path d="M21 4v5h-5" />
      </svg>
    ),
  },
  {
    title: 'Soporte 30 días post-lanzamiento',
    body: 'Después de entregarte el sitio, los primeros 30 días estamos disponibles sin costo extra: ajustes, dudas, contenido, dominio, lo que necesites.',
    badge: 'Te acompañamos',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

export default function GarantiasSection() {
  const reduce = useReducedMotion();

  return (
    <section className="garantias-section" id="garantias">
      <div className="section-wrap">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Sin riesgo para ti</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Tu inversión, <span className="accent">protegida.</span>
          </h2>
          <p className="garantias-subtitle">
            Si te preocupa el "¿y si no me gusta?" o "¿y si tardan demasiado?" —
            tenemos las respuestas por escrito antes de empezar.
          </p>
        </motion.div>

        <div className="garantias-grid">
          {GARANTIAS.map((g, i) => (
            <motion.div
              key={i}
              className="garantias-card glow-card"
              initial={reduce ? false : { opacity: 0, y: 50, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.7,
                delay: i * 0.12,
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
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{
                    duration: 4 + i * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.6,
                  }}
                />
              )}
              <div className="garantias-icon glow-card-inner">{g.icon}</div>
              <span className="garantias-badge glow-card-inner">{g.badge}</span>
              <h3 className="garantias-card-title glow-card-inner">{g.title}</h3>
              <p className="garantias-card-body glow-card-inner">{g.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="garantias-footnote"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Todas las garantías se firman en el contrato antes de pagar el anticipo.
        </motion.p>
      </div>
    </section>
  );
}
