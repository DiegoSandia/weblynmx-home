'use client';

import { motion, useReducedMotion } from 'framer-motion';

const ROWS = [
  {
    problem: 'La decisión se toma en segundos',
    problemBody: 'Un cliente se forma una opinión de tu negocio antes de leer tu propuesta.',
    solution: 'Sitio web premium',
    solutionBody: 'Diseño a la medida que transmite nivel en los primeros segundos y carga rápido en cualquier celular.',
  },
  {
    problem: 'La imagen queda por debajo del servicio',
    problemBody: 'Trabajas con un estándar alto, pero el sitio y las redes no lo comunican.',
    solution: 'Identidad visual',
    solutionBody: 'Logo, paleta, tipografía y un sistema visual coherente en cada lugar donde te encuentran.',
  },
  {
    problem: 'La conversación arranca por precio',
    problemBody: 'Cuando el valor no queda claro desde el primer contacto, la charla empieza en el número.',
    solution: 'Copy orientado a negocio',
    solutionBody: 'Textos que explican qué haces y por qué vale lo que cuesta, antes de que pregunten el precio.',
  },
  {
    problem: 'El contacto se pierde en el camino',
    problemBody: 'Visitas que no encuentran cómo escribirte, formularios que nadie revisa, WhatsApp sin contexto.',
    solution: 'Sistemas de contacto',
    solutionBody: 'Rutas claras a WhatsApp y formularios, con mensajes que llegan identificados y seguimiento.',
  },
];

const GARANTIAS = [
  {
    title: 'Plazo por contrato',
    body: 'Si no cumplimos la fecha acordada, te devolvemos el 100% del anticipo.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: 'Revisiones ilimitadas',
    body: 'Iteramos hasta que el resultado refleje cómo quieres que te perciban.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a9 9 0 1 1-3-6.7" />
        <path d="M21 4v5h-5" />
      </svg>
    ),
  },
  {
    title: '30 días de soporte',
    body: 'Ajustes, dudas, dominio y contenido después del lanzamiento, sin costo.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function ValorSection() {
  const reduce = useReducedMotion();
  const fadeUp = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section className="valor-section" id="que-hacemos">
      <div className="section-wrap">
        <motion.div className="section-header" {...fadeUp()}>
          <span className="eyebrow">Qué encontramos · Qué construimos</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Negocios sólidos con una presencia digital <span className="accent">por debajo de su nivel.</span>
          </h2>
          <p className="valor-subtitle">
            Casi nunca es falta de trabajo o de calidad. Es que la presencia digital se fue
            armando por partes. Esto es lo que solemos encontrar y lo que construimos en su lugar.
          </p>
        </motion.div>

        <div className="valor-table" role="list">
          <div className="valor-head" aria-hidden="true">
            <span>Lo que pasa hoy</span>
            <span>Lo que construimos</span>
          </div>
          {ROWS.map((r, i) => (
            <motion.div className="valor-row" role="listitem" key={r.solution} {...fadeUp(i * 0.08)}>
              <span className="valor-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className="valor-problem">
                <h3>{r.problem}</h3>
                <p>{r.problemBody}</p>
              </div>
              <span className="valor-arrow" aria-hidden="true">→</span>
              <div className="valor-solution">
                <h3>{r.solution}</h3>
                <p>{r.solutionBody}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div className="valor-garantias" id="garantias" {...fadeUp(0.1)}>
          <div className="valor-garantias-head">
            <span className="eyebrow">Sin riesgo para ti</span>
            <h3 className="valor-garantias-title">
              Tu inversión, <span className="accent">protegida.</span>
            </h3>
          </div>
          <ul className="valor-garantias-list">
            {GARANTIAS.map((g) => (
              <li key={g.title}>
                <span className="valor-garantia-icon">{g.icon}</span>
                <div>
                  <strong>{g.title}</strong>
                  <p>{g.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="valor-garantias-foot">
            Todas las garantías se firman en el contrato antes de pagar el anticipo.{' '}
            <a href="/paquetes" className="qh-link">Ver alcances y precios →</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
