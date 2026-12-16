'use client';

import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * `muestra: true` marca los proyectos de demostración. La tarjeta lo dice en pantalla:
 * un visitante tiene que poder distinguir el trabajo entregado del ejemplo.
 *
 * `resultado`, `metric` y `metricLabel` solo se muestran si tienen valor. Llénalos
 * únicamente con datos reales confirmados por el cliente, nunca con estimaciones.
 */
const CASOS = [
  {
    tag: 'Restaurante',
    name: 'El Agave',
    service: 'Sitio + Menú Digital',
    img: '/Proyectos/el-agave.webp',
    video: '/Proyectos/el-agave.mp4',
    url: 'https://el-agave-arandas.com',
    muestra: false,
    partida:
      'Dos sucursales en Tlalnepantla con una carta amplia y precios que se mueven. Cada ajuste obligaba a reimprimir, y quien quería ver el menú antes de llegar no tenía dónde.',
    solucion:
      'Menú digital por categorías con precios al día, reservas y preguntas directo por WhatsApp, ubicación de las dos sucursales y una sección para posadas y grupos. Se instala como app en el celular del comensal.',
    resultado: '',
    metric: '',
    metricLabel: '',
  },
  {
    tag: 'Bienes Raíces',
    name: 'Summit',
    service: 'Landing de Ventas',
    img: '/Proyectos/summit.webp',
    video: '',
    url: '',
    muestra: true,
    partida:
      'Propiedades de ticket alto anunciadas con enlaces genéricos que restaban seriedad justo frente al comprador más exigente.',
    solucion:
      'Landing de ventas con catálogo de propiedades, recorrido visual y contacto directo con el asesor, pensada para recibir tráfico de anuncios.',
    resultado: '',
    metric: '',
    metricLabel: '',
  },
  {
    tag: 'Clínica Dental',
    name: 'Elevate',
    service: 'Sitio Premium',
    img: '/Proyectos/elevate.webp',
    video: '',
    url: '',
    muestra: true,
    partida:
      'Equipo y tratamientos de primer nivel, pero un sitio que generaba dudas antes de la primera cita.',
    solucion:
      'Sitio premium con agenda de citas y tratamientos explicados sin tecnicismos. Diseño que transmite lo mismo que el consultorio: limpieza y precisión.',
    resultado: '',
    metric: '',
    metricLabel: '',
  },
];


function CasoMedia({ img, video, alt }: { img: string; video: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.removeAttribute('autoplay');
      v.pause();
      v.currentTime = 0;
    }
  }, []);

  if (!video) {
    return (
      <img
        src={img}
        alt={alt}
        width={1400}
        height={788}
        loading="lazy"
        decoding="async"
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
      />
    );
  }

  return (
    <video
      ref={ref}
      poster={img}
      aria-label={alt}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    >
      <source src={video} type="video/mp4" />
    </video>
  );
}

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
          <span className="eyebrow">Nuestro trabajo</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Cada tipo de negocio, <span className="accent">su propia solución.</span>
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
                <CasoMedia img={c.img} video={c.video} alt={`${c.name} · ${c.service}`} />
                <span className="pf-tag">{c.tag}</span>
                {!c.muestra && <span className="caso-badge-live">Cliente real</span>}
              </div>

              <div className="caso-body">
                <span className="caso-service">{c.service}</span>
                <h3 className="caso-name">{c.name}</h3>

                <div className="caso-block">
                  <span className="caso-label">El reto</span>
                  <p>{c.partida}</p>
                </div>
                <div className="caso-block">
                  <span className="caso-label">Lo que diseñamos</span>
                  <p>{c.solucion}</p>
                </div>
                {c.resultado && (
                  <div className="caso-block">
                    <span className="caso-label">Lo que cambió</span>
                    <p>{c.resultado}</p>
                  </div>
                )}

                {c.metric && (
                  <div className="caso-metric">
                    <span className="caso-metric-num">{c.metric}</span>
                    <span className="caso-metric-label">{c.metricLabel}</span>
                  </div>
                )}

                {c.url ? (
                  <a
                    className="caso-live"
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver el sitio en vivo <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="caso-muestra">Proyecto de muestra</span>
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
          <p className="casos-cta-text">¿Quieres algo así para tu negocio?</p>
          <a href="/diagnostico" className="btn btn-primary magnetic">
            Obtener diagnóstico gratis <span className="arrow">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
