'use client';

import { motion, useReducedMotion } from 'framer-motion';

const PATHS = [
  {
    id: 'vender',
    tag: 'Conversión',
    title: 'Quiero vender más',
    body: 'Landing pages diseñadas para convertir, copy estratégico y estructura de ventas que guía al visitante hasta el sí.',
    outcomes: ['Landing page de alta conversión', 'Copy orientado a ventas', 'Flujo de contacto optimizado'],
    cta: { label: 'Ver paquetes de conversión', href: '/paquetes' },
    featured: false,
  },
  {
    id: 'marca',
    tag: 'Más popular',
    title: 'Quiero mejorar mi marca',
    body: 'Identidad visual, sitio web y presencia digital coherente que posiciona tu negocio como la opción premium de tu mercado.',
    outcomes: ['Identidad de marca completa', 'Sitio web a medida', 'Presencia digital unificada'],
    cta: { label: 'Ver paquetes de marca', href: '/paquetes' },
    featured: true,
  },
  {
    id: 'rapido',
    tag: 'Rápido',
    title: 'Necesito presencia ya',
    body: 'En 7-10 días hábiles tienes un sitio profesional en línea. Sin esperar meses, sin comprometer la calidad.',
    outcomes: ['Sitio listo en 7-10 días', 'Dominio y hosting incluidos', 'Optimizado para celular'],
    cta: { label: 'Ver paquete express', href: '/paquetes' },
    featured: false,
  },
];

export default function ObjetivoSection() {
  const reduce = useReducedMotion();

  return (
    <section className="obj-section" id="objetivo">
      <div className="section-wrap">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">¿Qué necesitas lograr?</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Elige tu <span className="accent">punto de partida.</span>
          </h2>
          <p className="obj-subtitle">
            No todos los negocios necesitan lo mismo. Por eso tenemos tres caminos.
          </p>
        </motion.div>

        <div className="obj-grid">
          {PATHS.map((path, i) => {
            // Las laterales entran rápido, la featured entra notoriamente después y desde mucho más abajo
            const delay = path.featured ? 0.55 : i * 0.18;
            const yStart = path.featured ? 100 : 60;
            const scaleStart = path.featured ? 0.88 : 0.94;

            return (
              <motion.div
                className={`obj-card${path.featured ? ' obj-card--featured' : ''}`}
                key={path.id}
                initial={reduce ? false : { opacity: 0, y: yStart, scale: scaleStart }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.9,
                  delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={
                  reduce
                    ? undefined
                    : {
                        y: path.featured ? -14 : -10,
                        scale: 1.02,
                        transition: { type: 'spring', stiffness: 280, damping: 18 },
                      }
                }
              >
                {/* Breathing notorio en la featured */}
                {path.featured && !reduce && (
                  <motion.div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 'inherit',
                      pointerEvents: 'none',
                      background:
                        'radial-gradient(circle at 50% 30%, rgba(139,255,97,0.22), transparent 60%)',
                    }}
                    animate={{ opacity: [0.4, 1, 0.4], scale: [0.95, 1.05, 0.95] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}

                <span className="obj-tag" style={{ position: 'relative', zIndex: 1 }}>{path.tag}</span>
                <h3 className="obj-card-title" style={{ position: 'relative', zIndex: 1 }}>{path.title}</h3>
                <p className="obj-card-body" style={{ position: 'relative', zIndex: 1 }}>{path.body}</p>

                <ul className="obj-outcomes" style={{ position: 'relative', zIndex: 1 }}>
                  {path.outcomes.map((o, j) => (
                    <li key={j} className="obj-outcome-item">
                      <span className="obj-check" aria-hidden="true">✓</span>
                      {o}
                    </li>
                  ))}
                </ul>

                <a
                  href={path.cta.href}
                  className={`btn ${path.featured ? 'btn-primary' : 'btn-outline'} obj-cta magnetic`}
                  style={{ position: 'relative', zIndex: 1 }}
                >
                  {path.cta.label} <span className="arrow">→</span>
                </a>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          className="obj-secondary-cta"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          ¿No sabes cuál elegir?{' '}
          <a href="/diagnostico" className="obj-diag-link">
            Pide el diagnóstico gratis y te orientamos →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
