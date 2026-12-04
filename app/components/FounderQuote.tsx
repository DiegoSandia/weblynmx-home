'use client';

import { motion, useReducedMotion } from 'framer-motion';

export default function FounderQuote() {
  const reduce = useReducedMotion();

  return (
    <section className="fq-section" id="fundador">
      <div className="section-wrap">
        <motion.figure
          className="fq-card"
          initial={reduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="fq-photo">
            <img
              src="/founder/diego.webp"
              alt="Diego Sánchez, fundador de WeblynMX"
              width={900}
              height={1125}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="fq-body">
            <span className="eyebrow">Quién está detrás</span>
            <blockquote className="fq-quote">
              Cuando trabajas conmigo, trabajas <span className="accent">conmigo</span>. Cada proyecto
              pasa por mis manos. Si tu sitio no comunica el valor real de tu negocio en los primeros
              segundos, no hice mi trabajo.
            </blockquote>
            <figcaption className="fq-caption">
              <strong>Diego Sánchez</strong>
              <span>Fundador de WeblynMX · Licenciado en Marketing Digital</span>
            </figcaption>
            <div className="fq-links">
              <a href="/nosotros" className="btn btn-outline magnetic">
                Conoce la historia <span className="arrow">→</span>
              </a>
              <a
                href="https://wa.me/525541426190?text=Hola%20Diego%2C%20quiero%20hablar%20sobre%20mi%20proyecto"
                target="_blank"
                rel="noopener noreferrer"
                className="fq-wa"
              >
                Escríbeme directo por WhatsApp
              </a>
            </div>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
