'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const FAQ = [
  {
    q: '¿Qué incluye el precio y por qué se ubica en ese rango?',
    a: 'Cada proyecto se diseña con estrategia, estructura comercial e identidad visual pensada para transmitir confianza. No entregamos plantillas genéricas: construimos una presencia digital alineada al nivel de tu negocio. Eso implica investigación, copy, diseño a medida y código propio — y es lo que sostiene el rango de inversión.',
  },
  {
    q: '¿Qué pasa si no me gusta el resultado?',
    a: 'Tenemos revisiones ilimitadas: iteramos hasta que el resultado refleje exactamente cómo quieres que te perciban tus clientes. Además, si en los primeros 7 días el primer diseño no te convence, te devolvemos el 100% del anticipo. El riesgo lo cargamos nosotros.',
  },
  {
    q: '¿Cuánto tarda realmente un proyecto?',
    a: 'Depende del paquete: una landing express está lista en 7-10 días hábiles, un sitio completo con identidad de marca toma 14-21 días. Los tiempos se pactan por escrito antes de empezar — y si no cumplimos, te devolvemos el anticipo (no es marketing, está en el contrato).',
  },
  {
    q: '¿Me ayudan después del lanzamiento?',
    a: 'Sí. Los primeros 30 días después del lanzamiento incluyen soporte gratuito: ajustes menores, configuración de correos, ayuda con contenido, dominio, hosting. Después tenemos planes de mantenimiento mensual opcionales, pero no obligatorios — tu sitio es tuyo.',
  },
  {
    q: '¿Puedo pagar en partes?',
    a: 'Sí. Trabajamos con 50% al iniciar y 50% al entregar. Para proyectos arriba de $20,000 MXN podemos partir en 3 pagos según el cronograma del proyecto. Si necesitas otra estructura, lo platicamos en la primera llamada.',
  },
  {
    q: '¿Con qué tecnología construyen los sitios?',
    a: 'Usamos Next.js sobre Vercel, el mismo stack con el que trabajan Notion, Nike o TikTok. En la práctica eso significa tres cosas para ti: carga en menos de 2 segundos, nada que actualizar ni parchar cada mes, y un sitio que es tuyo y puedes mover a donde quieras.',
  },
  {
    q: '¿Necesito tener mi contenido listo antes de empezar?',
    a: 'No es obligatorio. Si ya tienes textos y fotos, perfecto. Si no, te guiamos con un brief estructurado para sacar el copy y podemos ayudarte a producir fotos profesionales si tu paquete lo incluye. Nunca te dejamos solo frente a un Google Doc vacío.',
  },
  {
    q: '¿Trabajan con negocios fuera de CDMX?',
    a: 'Sí. Estamos basados en CDMX pero trabajamos con clientes en toda la República y el extranjero. Todo se hace de forma remota con llamadas semanales por Google Meet o Zoom. La distancia no es factor.',
  },
];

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
