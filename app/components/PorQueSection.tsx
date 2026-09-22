'use client';

import { motion, useReducedMotion } from 'framer-motion';

const ITEMS = [
  {
    tag: 'Mobile-first',
    title: 'Diseñado para donde está tu cliente',
    body: 'Más del 70% del tráfico llega desde celular. Cada proyecto nace desde la pantalla más pequeña.',
  },
  {
    tag: 'Velocidad',
    title: 'Carga en menos de 2 segundos',
    body: 'Un sitio lento pierde ventas. Optimizamos cada pixel para que Google y tu cliente te vean primero.',
  },
  {
    tag: 'Diseño premium',
    title: 'Sin plantillas. Sin atajos.',
    body: 'Cada proyecto es único. No vendemos temas de WordPress ni Wix glorificado — construimos tu marca.',
  },
  {
    tag: 'Percepción de valor',
    title: 'La gente paga por lo que percibe',
    body: 'Subir precios sin cambiar tu imagen es difícil. Con la presencia correcta, el mercado te reposiciona.',
  },
  {
    tag: 'Conversión',
    title: 'Diseño que vende, no solo que se ve bien',
    body: 'Copy estratégico, flujos claros y CTAs que llevan al cliente a actuar. No diseño de vitrina.',
  },
  {
    tag: 'IA aplicada',
    title: 'Más rápido sin sacrificar calidad',
    body: 'Usamos inteligencia artificial donde acelera — generación de copy, assets, pruebas. Nunca donde importa el criterio humano.',
  },
];

export default function PorQueSection() {
  const reduce = useReducedMotion();

  return (
    <section className="pq-section" id="por-que">
      <div className="section-wrap">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Por qué WeblynMX</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            No somos una agencia más. <span className="accent">Aquí está la diferencia.</span>
          </h2>
        </motion.div>

        <div className="pq-grid">
          {ITEMS.map((item, i) => (
            <motion.div
              className="pq-card glow-card"
              key={i}
              initial={reduce ? false : { opacity: 0, y: 40, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.65,
                delay: (i % 3) * 0.12 + Math.floor(i / 3) * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={
                reduce
                  ? undefined
                  : {
                      y: -8,
                      scale: 1.02,
                      transition: { type: 'spring', stiffness: 300, damping: 18 },
                    }
              }
            >
              {!reduce && (
                <motion.div
                  className="glow-card-aura"
                  aria-hidden="true"
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{
                    duration: 4.5 + (i % 3) * 0.3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.4,
                  }}
                />
              )}
              <span className="pq-tag glow-card-inner">{item.tag}</span>
              <h3 className="pq-card-title glow-card-inner">{item.title}</h3>
              <p className="pq-card-body glow-card-inner">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
