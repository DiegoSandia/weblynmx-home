'use client';

import { motion, useReducedMotion } from 'framer-motion';

// EDITAR: cada caso debe corresponder a un proyecto real entregado.
// El campo `metric` solo se muestra si tiene valor — llénalo únicamente con
// resultados reales confirmados por el cliente (ej. '+38% reservas en 60 días').
const CASOS = [
  {
    tag: 'Restaurante',
    name: 'Casa Aurelio',
    service: 'Menú Digital + Sitio',
    img: '/Proyectos/casa-aurelio.webp',
    partida:
      'Menú impreso que había que reimprimir con cada cambio de precios, y una presencia digital que no reflejaba la calidad de la cocina.',
    solucion:
      'Menú digital con QR por mesa y sitio con ubicación y reservas directas por WhatsApp. Todo carga en menos de 2 segundos desde cualquier celular.',
    resultado:
      'Los precios se actualizan en minutos sin pasar por imprenta. El primer contacto con el cliente ya está al nivel del lugar.',
    metric: '',
    metricLabel: '',
  },
  {
    tag: 'Bienes Raíces',
    name: 'Summit',
    service: 'Landing de Ventas',
    img: '/Proyectos/summit.webp',
    partida:
      'Propiedades de ticket alto anunciadas con enlaces genéricos que restaban seriedad justo frente al comprador más exigente.',
    solucion:
      'Landing de ventas con catálogo de propiedades, recorrido visual y contacto directo con el asesor, pensada para recibir tráfico de anuncios.',
    resultado:
      'Cada campaña ahora apunta a una página que respalda el precio de la propiedad en vez de ponerlo en duda.',
    metric: '',
    metricLabel: '',
  },
  {
    tag: 'Clínica Dental',
    name: 'Elevate',
    service: 'Sitio Premium',
    img: '/Proyectos/elevate.webp',
    partida:
      'Equipo y tratamientos de primer nivel, pero un sitio que generaba dudas antes de la primera cita.',
    solucion:
      'Sitio premium con agenda de citas y tratamientos explicados sin tecnicismos. Diseño que transmite lo mismo que el consultorio: limpieza y precisión.',
    resultado:
      'La primera impresión ocurre en el sitio, no en la sala de espera. El paciente llega a consulta ya convencido.',
    metric: '',
    metricLabel: '',
  },
];

export default function CasosSection() {
  const reduce = useReducedMotion();

  return (
    <section id="casos">
      <div className="section-wrap">
        <motion.div
          className="section-header"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Casos de estudio</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            El antes, el después y el <span className="accent">porqué.</span>
          </h2>
        </motion.div>

        <div className="casos-list">
          {CASOS.map((c, i) => (
            <motion.article
              key={c.name}
              className={`caso-card${i % 2 === 1 ? ' caso-card-flip' : ''}`}
              initial={reduce ? false : { opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="caso-media">
                <img
                  src={c.img}
                  alt={`${c.name} · ${c.service}`}
                  width={1400}
                  height={788}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
                <span className="pf-tag">{c.tag}</span>
              </div>

              <div className="caso-body">
                <span className="caso-service">{c.service}</span>
                <h3 className="caso-name">{c.name}</h3>

                <div className="caso-block">
                  <span className="caso-label">El punto de partida</span>
                  <p>{c.partida}</p>
                </div>
                <div className="caso-block">
                  <span className="caso-label">Lo que construimos</span>
                  <p>{c.solucion}</p>
                </div>
                <div className="caso-block">
                  <span className="caso-label">Lo que cambió</span>
                  <p>{c.resultado}</p>
                </div>

                {c.metric && (
                  <div className="caso-metric">
                    <span className="caso-metric-num">{c.metric}</span>
                    <span className="caso-metric-label">{c.metricLabel}</span>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="casos-cta"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="casos-cta-text">¿Tu negocio podría ser el siguiente caso?</p>
          <a href="/diagnostico" className="btn btn-primary magnetic">
            Obtener diagnóstico gratis <span className="arrow">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
