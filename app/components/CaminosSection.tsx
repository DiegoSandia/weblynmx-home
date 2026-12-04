'use client';

import { motion, useReducedMotion } from 'framer-motion';

export default function CaminosSection() {
  const reduce = useReducedMotion();

  return (
    <section className="caminos-section" id="caminos">
      <div className="section-wrap">
        <motion.div
          className="section-header caminos-header"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Por dónde empezar</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Te recomendamos la ruta correcta <span className="accent">según tu negocio.</span>
          </h2>
          <p className="caminos-subtitle">
            La mayoría empieza con un diagnóstico gratuito. Si ya tienes claro
            qué necesitas, puedes ir directo a las soluciones.
          </p>
        </motion.div>

        <div className="caminos-grid">
          {/* CAMINO A — Diagnóstico (destacado) */}
          <motion.a
            href="/diagnostico"
            className="camino-card camino-card--primary"
            initial={reduce ? false : { opacity: 0, y: 60, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            whileHover={
              reduce
                ? undefined
                : {
                    y: -10,
                    transition: { type: 'spring', stiffness: 260, damping: 20 },
                  }
            }
          >
            {!reduce && (
              <motion.div
                className="camino-aura"
                aria-hidden="true"
                animate={{ opacity: [0.55, 1, 0.55], scale: [0.95, 1.05, 0.95] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}

            <div className="camino-inner">
              <div className="camino-top">
                <span className="camino-badge">Recomendado · Gratis</span>
                <div className="camino-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m21 21-4.35-4.35" />
                    <path d="M8 11h6" />
                    <path d="M11 8v6" />
                  </svg>
                </div>
              </div>

              <div className="camino-body">
                <h3 className="camino-title">
                  Quiero saber qué<br />
                  necesita mi negocio
                </h3>
                <p className="camino-desc">
                  Revisamos tu presencia digital actual y te decimos qué
                  conviene mejorar, en qué orden y cuánto cuesta. Sin compromiso.
                </p>
              </div>

              <div className="camino-bottom">
                <span className="camino-cta">
                  Obtener diagnóstico gratis
                  <span className="camino-arrow" aria-hidden="true">→</span>
                </span>
                <div className="camino-meta">
                  <span>Menos de 1 minuto</span>
                  <span aria-hidden="true">·</span>
                  <span>Respuesta en menos de 24 h</span>
                </div>
              </div>
            </div>
          </motion.a>

          {/* CAMINO B — Paquetes */}
          <motion.a
            href="/paquetes"
            className="camino-card camino-card--secondary"
            initial={reduce ? false : { opacity: 0, y: 60, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            whileHover={
              reduce
                ? undefined
                : {
                    y: -10,
                    transition: { type: 'spring', stiffness: 260, damping: 20 },
                  }
            }
          >
            <div className="camino-inner">
              <div className="camino-top">
                <span className="camino-badge camino-badge--outline">Soluciones por proyecto</span>
                <div className="camino-icon camino-icon--outline" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 8V21H3V8" />
                    <path d="M1 3h22v5H1z" />
                    <path d="M10 12h4" />
                  </svg>
                </div>
              </div>

              <div className="camino-body">
                <h3 className="camino-title">
                  Ya sé lo que<br />
                  quiero
                </h3>
                <p className="camino-desc">
                  Explora soluciones claras según el tipo de proyecto.
                  Precios definidos, entregables concretos y tiempos por escrito.
                </p>
              </div>

              <div className="camino-bottom">
                <span className="camino-cta camino-cta--outline">
                  Ver paquetes
                  <span className="camino-arrow" aria-hidden="true">→</span>
                </span>
                <div className="camino-meta">
                  <span>Desde $6,500 MXN</span>
                  <span aria-hidden="true">·</span>
                  <span>Alcance y tiempos por escrito</span>
                </div>
              </div>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
