'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FAQ } from '../lib/faq';

export default function FAQSection() {
  const reduce = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="faq-section" id="faq">
      <div className="section-wrap">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Preguntas frecuentes</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Las dudas reales, <span className="accent">respondidas directo.</span>
          </h2>
          <p className="faq-subtitle">
            Si tienes una pregunta que no está aquí, escríbenos por WhatsApp y te
            la contestamos en menos de 2 horas: sin agendar llamada y sin pedir tus
            datos primero.
          </p>
        </motion.div>

        <div className="faq-list">
          {FAQ.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <motion.div
                key={i}
                className={`faq-item${isOpen ? ' is-open' : ''}`}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <button
                  className="faq-question"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="faq-q-text">{item.q}</span>
                  <span className={`faq-toggle${isOpen ? ' is-open' : ''}`} aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq-answer-wrap"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="faq-answer">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="faq-footer"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="faq-footer-text">¿Tienes otra duda?</p>
          <a
            href="https://wa.me/525541426190?text=Hola%2C%20tengo%20una%20pregunta%20sobre%20WeblynMX.%20Quiero%20que%20mi%20presencia%20digital%20refleje%20mejor%20el%20nivel%20real%20de%20mi%20negocio."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary magnetic"
          >
            Pregúntanos por WhatsApp <span className="arrow">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
