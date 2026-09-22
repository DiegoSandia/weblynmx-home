'use client';

import { motion, useReducedMotion } from 'framer-motion';

const CARDS = [
  {
    icon: '◴',
    title: 'La decisión se toma en segundos',
    body: 'Un cliente se forma una opinión de tu negocio antes de leer tu propuesta. Si la presencia digital está desactualizada, esa opinión se forma sin ti.',
  },
  {
    icon: '◈',
    title: 'La imagen queda por debajo del servicio',
    body: 'Trabajas con un estándar alto, pero el sitio, las redes y los materiales no lo comunican. El resultado se percibe menos confiable de lo que realmente es.',
  },
  {
    icon: '◎',
    title: 'La conversación arranca por precio',
    body: 'Cuando el valor no queda claro desde el primer contacto, la charla empieza en el número. Con una presencia sólida, empieza en el alcance.',
  },
  {
    icon: '◇',
    title: 'El contacto se pierde en el camino',
    body: 'Visitas que no encuentran cómo escribirte, formularios que nadie revisa, WhatsApp sin contexto. Interés real que nunca llega a ser una cotización.',
  },
];

export default function ProblemaSection() {
  const reduce = useReducedMotion();

  return (
    <section className="prob-section" id="problema">
      <div className="section-wrap">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Qué solemos encontrar</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Negocios sólidos con una presencia digital <span className="accent">por debajo de su nivel.</span>
          </h2>
          <p className="prob-subtitle">
            Casi nunca es falta de trabajo o de calidad. Es que la presencia digital
            se fue armando por partes y dejó de contar la historia completa.
          </p>
        </motion.div>

        <div className="prob-grid">
          {CARDS.map((c, i) => (
            <motion.div
              className="prob-card glow-card"
              key={i}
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
                  animate={{ opacity: [0.25, 0.55, 0.25] }}
                  transition={{
                    duration: 4 + i * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.6,
                  }}
                />
              )}
              <span className="prob-icon glow-card-inner">{c.icon}</span>
              <h3 className="prob-card-title glow-card-inner">{c.title}</h3>
              <p className="prob-card-body glow-card-inner">{c.body}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="prob-cta-text"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          ¿Te suena familiar alguno?{' '}
          <a href="/diagnostico" className="prob-inline-link">
            Obtener diagnóstico gratis →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
