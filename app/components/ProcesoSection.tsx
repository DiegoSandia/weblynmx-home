'use client';

import { motion, useReducedMotion } from 'framer-motion';

const STEPS = [
  {
    num: '01',
    label: 'Diagnóstico',
    body: 'Analizamos tu situación actual: sitio, redes, marca y mercado. Sin suposiciones.',
  },
  {
    num: '02',
    label: 'Estrategia',
    body: 'Definimos el camino correcto según tus objetivos, tiempo y presupuesto real.',
  },
  {
    num: '03',
    label: 'Diseño',
    body: 'Creamos todo lo visual: sitio, identidad, copy. Diseño premium, no plantillas.',
  },
  {
    num: '04',
    label: 'Lanzamiento',
    body: 'Publicamos, optimizamos y te entregamos con soporte. Tu negocio, listo para crecer.',
  },
];

export default function ProcesoSection() {
  const reduce = useReducedMotion();

  return (
    <section className="proc-section" id="proceso">
      <div className="section-wrap">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Cómo trabajamos</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Simple, rápido y <span className="accent">sin sorpresas.</span>
          </h2>
        </motion.div>

        <motion.div
          className="proc-track proc-track--motion"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* SVG line que se dibuja sola */}
          {!reduce && (
            <svg
              className="proc-line-svg"
              viewBox="0 0 100 2"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.line
                x1="12.5"
                y1="1"
                x2="87.5"
                y2="1"
                stroke="rgba(139,255,97,0.7)"
                strokeWidth="3"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                style={{ filter: 'drop-shadow(0 0 6px rgba(139,255,97,0.5))' }}
                variants={{
                  hidden: { pathLength: 0, opacity: 0 },
                  visible: {
                    pathLength: 1,
                    opacity: 1,
                    transition: { duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.3 },
                  },
                }}
              />
            </svg>
          )}

          {STEPS.map((s, i) => (
            <motion.div
              className="proc-step"
              key={i}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.7,
                    delay: 0.5 + i * 0.25,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            >
              <motion.div
                className="proc-step-num"
                variants={{
                  hidden: { scale: 0, rotate: -180 },
                  visible: {
                    scale: 1,
                    rotate: 0,
                    transition: {
                      type: 'spring',
                      stiffness: 260,
                      damping: 16,
                      delay: 0.55 + i * 0.25,
                    },
                  },
                }}
                whileHover={
                  reduce
                    ? undefined
                    : {
                        scale: 1.15,
                        borderColor: 'rgba(139,255,97,0.8)',
                        boxShadow: '0 0 24px rgba(139,255,97,0.4)',
                        transition: { type: 'spring', stiffness: 400, damping: 14 },
                      }
                }
              >
                {s.num}
              </motion.div>
              <div className="proc-step-body">
                <h3 className="proc-step-label">{s.label}</h3>
                <p className="proc-step-text">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
