'use client';

import { motion, useReducedMotion } from 'framer-motion';

export default function FounderSection() {
  const reduce = useReducedMotion();

  return (
    <section className="founder-section" id="fundador">
      <div className="section-wrap">
        <div className="founder-grid">
          {/* Foto / avatar */}
          <motion.div
            className="founder-visual"
            initial={reduce ? false : { opacity: 0, x: -40, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="founder-visual-wrap">
              {!reduce && (
                <motion.div
                  className="founder-glow"
                  aria-hidden="true"
                  animate={{ opacity: [0.4, 0.85, 0.4], scale: [0.95, 1.05, 0.95] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              <div className="founder-photo">
                <img
                  src="/founder/diego.webp"
                  alt="Diego Sánchez, fundador de WeblynMX"
                  width={900}
                  height={1125}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    const placeholder = (e.target as HTMLImageElement).nextElementSibling as HTMLElement | null;
                    if (placeholder) placeholder.style.display = 'flex';
                  }}
                />
                <div className="founder-placeholder" style={{ display: 'none' }}>
                  <span className="founder-placeholder-initials">DS</span>
                  <span className="founder-placeholder-label">Foto del fundador</span>
                </div>
              </div>
              <div className="founder-badge">
                <span className="founder-badge-dot" />
                Fundador · WeblynMX
              </div>
            </div>
          </motion.div>

          {/* Texto */}
          <motion.div
            className="founder-content"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow">Quién está detrás</span>
            <h2 className="founder-title">
              Hola, soy <span className="accent">Diego Sánchez.</span>
            </h2>
            <p className="founder-credential">
              Licenciado en Marketing Digital · Fundador de WeblynMX
            </p>
            <div className="founder-body">
              <p>
                Vengo del marketing digital. Estudié la carrera porque me obsesionaba
                una pregunta: <strong>¿por qué tantos negocios mexicanos sólidos tienen
                una presencia digital por debajo de su nivel?</strong>
              </p>
              <p>
                Hace un año fundé <strong>WeblynMX</strong> para cambiar eso. Sitios
                web a la medida, identidad de marca con propósito y la estrategia
                detrás para que todo trabaje en conjunto. Sin plantillas, sin
                shortcuts, sin agencias en cadena.
              </p>
              <p>
                Cuando trabajas conmigo, trabajas <strong>conmigo</strong>. No hay
                equipo subcontratado, no hay templates con tu logo encima. Cada
                proyecto pasa por mis manos — porque la única forma de hacer trabajo
                serio es haciéndolo serio.
              </p>
              <p>
                Si tu sitio no comunica el valor real de tu negocio en los primeros
                5 segundos, no hicimos nuestro trabajo. Esa es mi única promesa.
              </p>
            </div>

            <div className="founder-ctas">
              <a href="/diagnostico" className="btn btn-primary magnetic">
                Pide tu diagnóstico gratis <span className="arrow">→</span>
              </a>
              <a
                href="https://wa.me/525541426190?text=Hola%20Diego%2C%20quiero%20hablar%20sobre%20mi%20proyecto"
                target="_blank"
                rel="noopener noreferrer"
                className="founder-wa-link"
              >
                O escríbeme directo por WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
