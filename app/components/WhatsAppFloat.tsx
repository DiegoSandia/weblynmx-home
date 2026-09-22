'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'framer-motion';

const WA_NUMBER = '525541426190';

type FbqFn = (...args: unknown[]) => void;
type WindowWithFbq = Window & { fbq?: FbqFn };

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [nombre, setNombre] = useState('');
  const [negocio, setNegocio] = useState('');
  const [interes, setInteres] = useState('');
  const [mensaje, setMensaje] = useState('');
  const nombreRef = useRef<HTMLInputElement | null>(null);

  // Botón aparece a los 1.2s (no roba al hero)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  // Tooltip auto-pop invitando a click
  useEffect(() => {
    const inT = setTimeout(() => setTooltipOpen(true), 4500);
    const outT = setTimeout(() => setTooltipOpen(false), 9500);
    return () => {
      clearTimeout(inT);
      clearTimeout(outT);
    };
  }, []);

  // Lock scroll cuando modal abierto
  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [modalOpen]);

  // ESC para cerrar
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  // Auto-focus primer input al abrir
  useEffect(() => {
    if (modalOpen) {
      setTimeout(() => nombreRef.current?.focus(), 250);
    }
  }, [modalOpen]);

  function openModal() {
    setModalOpen(true);
    setTooltipOpen(false);
  }

  function submitToWhatsApp(e: React.FormEvent) {
    e.preventDefault();

    if (!nombre.trim()) {
      nombreRef.current?.focus();
      return;
    }

    // Construir mensaje personalizado
    const lines = [
      `Hola, soy *${nombre.trim()}*.`,
    ];
    if (negocio.trim()) lines.push(`Mi negocio: ${negocio.trim()}`);
    if (interes) lines.push(`Me interesa: ${interes}`);
    if (mensaje.trim()) {
      lines.push('');
      lines.push(mensaje.trim());
    }
    if (!interes && !mensaje.trim()) {
      lines.push('');
      lines.push(
        'Mi presencia digital no refleja el nivel real de mi negocio y quiero verla más profesional y confiable.'
      );
    }
    lines.push('');
    lines.push('(Vengo desde weblynmx.com)');

    const text = encodeURIComponent(lines.join('\n'));
    const url = `https://wa.me/${WA_NUMBER}?text=${text}`;

    // Meta Pixel event
    if (typeof window !== 'undefined') {
      const w = window as WindowWithFbq;
      if (w.fbq) {
        w.fbq('track', 'Contact', { method: 'WhatsApp', source: 'float_modal' });
      }
    }

    setModalOpen(false);

    // Reset form pero después de abrir WA
    setTimeout(() => {
      setNombre('');
      setNegocio('');
      setInteres('');
      setMensaje('');
    }, 400);

    // Abrir WhatsApp
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  const modalVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
    exit: {
      opacity: 0,
      y: 20,
      scale: 0.96,
      transition: { duration: 0.25 },
    },
  };

  const backdropVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.25 } },
  };

  const reduce = useReducedMotion();

  return (
    <>
      {/* Botón flotante */}
      <button
        type="button"
        aria-label="Escríbenos por WhatsApp"
        aria-haspopup="dialog"
        className={`wa-float${visible ? ' is-visible' : ''}`}
        onClick={openModal}
      >
        <span className={`wa-float-tooltip${tooltipOpen ? ' is-open' : ''}`}>
          <span className="wa-float-tooltip-text">Escríbenos · Te respondemos en menos de 2 h</span>
          <span
            role="button"
            tabIndex={0}
            className="wa-float-tooltip-close"
            aria-label="Cerrar mensaje"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setTooltipOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                setTooltipOpen(false);
              }
            }}
          >
            ×
          </span>
        </span>

        <span className="wa-float-pulse" aria-hidden="true" />
        <span className="wa-float-pulse wa-float-pulse-delay" aria-hidden="true" />

        <svg
          className="wa-float-icon"
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.003 0C7.166 0 .003 7.163.003 16c0 2.823.74 5.475 2.034 7.781L0 32l8.404-2.001A15.93 15.93 0 0 0 16.003 32C24.84 32 32 24.837 32 16S24.84 0 16.003 0zm0 29.118c-2.491 0-4.83-.696-6.823-1.91l-.49-.291-5.06 1.205 1.236-4.937-.32-.51A13.054 13.054 0 0 1 2.886 16c0-7.234 5.886-13.118 13.117-13.118 7.232 0 13.117 5.884 13.117 13.118 0 7.232-5.885 13.118-13.117 13.118zm7.193-9.81c-.394-.197-2.331-1.15-2.692-1.281-.36-.13-.622-.196-.884.197-.262.394-1.015 1.281-1.244 1.544-.23.262-.46.295-.852.099-.394-.197-1.661-.612-3.165-1.952-1.17-1.044-1.96-2.332-2.19-2.726-.23-.394-.024-.607.173-.803.177-.176.394-.46.591-.689.197-.23.262-.394.394-.656.131-.262.066-.492-.033-.689-.099-.197-.884-2.131-1.211-2.918-.319-.764-.643-.66-.884-.673-.229-.012-.491-.014-.754-.014a1.45 1.45 0 0 0-1.048.491c-.36.394-1.375 1.343-1.375 3.276 0 1.933 1.408 3.802 1.605 4.064.197.262 2.77 4.231 6.71 5.93.938.405 1.67.647 2.241.829.941.299 1.798.257 2.476.156.755-.113 2.331-.953 2.661-1.873.33-.92.33-1.71.231-1.873-.099-.164-.36-.262-.754-.46z" />
        </svg>
      </button>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div
              className="wa-modal-backdrop"
              variants={backdropVariants}
              initial={reduce ? { opacity: 0 } : 'hidden'}
              animate={reduce ? { opacity: 1 } : 'visible'}
              exit={reduce ? { opacity: 0 } : 'exit'}
              onClick={() => setModalOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              className="wa-modal"
              variants={modalVariants}
              initial={reduce ? { opacity: 0 } : 'hidden'}
              animate={reduce ? { opacity: 1 } : 'visible'}
              exit={reduce ? { opacity: 0 } : 'exit'}
              role="dialog"
              aria-modal="true"
              aria-labelledby="wa-modal-title"
            >
              <button
                type="button"
                className="wa-modal-close"
                aria-label="Cerrar"
                onClick={() => setModalOpen(false)}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>

              <div className="wa-modal-header">
                <div className="wa-modal-icon">
                  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
                    <path d="M16.003 0C7.166 0 .003 7.163.003 16c0 2.823.74 5.475 2.034 7.781L0 32l8.404-2.001A15.93 15.93 0 0 0 16.003 32C24.84 32 32 24.837 32 16S24.84 0 16.003 0zm7.193 19.308c-.394-.197-2.331-1.15-2.692-1.281-.36-.13-.622-.196-.884.197-.262.394-1.015 1.281-1.244 1.544-.23.262-.46.295-.852.099-.394-.197-1.661-.612-3.165-1.952-1.17-1.044-1.96-2.332-2.19-2.726-.23-.394-.024-.607.173-.803.177-.176.394-.46.591-.689.197-.23.262-.394.394-.656.131-.262.066-.492-.033-.689-.099-.197-.884-2.131-1.211-2.918-.319-.764-.643-.66-.884-.673-.229-.012-.491-.014-.754-.014a1.45 1.45 0 0 0-1.048.491c-.36.394-1.375 1.343-1.375 3.276 0 1.933 1.408 3.802 1.605 4.064.197.262 2.77 4.231 6.71 5.93.938.405 1.67.647 2.241.829.941.299 1.798.257 2.476.156.755-.113 2.331-.953 2.661-1.873.33-.92.33-1.71.231-1.873-.099-.164-.36-.262-.754-.46z" />
                  </svg>
                </div>
                <div>
                  <p className="wa-modal-eyebrow">WhatsApp directo</p>
                  <h2 id="wa-modal-title" className="wa-modal-title">
                    Cuéntanos un poco <span className="accent">y te contactamos.</span>
                  </h2>
                </div>
              </div>

              <p className="wa-modal-sub">
                Respondemos en menos de 2&nbsp;h en horario laboral. Sin bots, sin
                cadenas — te escribe una persona real.
              </p>

              <form className="wa-modal-form" onSubmit={submitToWhatsApp} noValidate>
                <label className="wa-modal-field">
                  <span className="wa-modal-label">Tu nombre *</span>
                  <input
                    ref={nombreRef}
                    type="text"
                    className="wa-modal-input"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Diego Sánchez"
                    required
                    autoComplete="name"
                  />
                </label>

                <label className="wa-modal-field">
                  <span className="wa-modal-label">Tu negocio o industria</span>
                  <input
                    type="text"
                    className="wa-modal-input"
                    value={negocio}
                    onChange={(e) => setNegocio(e.target.value)}
                    placeholder="Ej: Restaurante en Roma, Clínica dental, Consultor…"
                    autoComplete="organization"
                  />
                </label>

                <div className="wa-modal-field">
                  <span className="wa-modal-label">¿En qué te podemos ayudar?</span>
                  <div className="wa-modal-chips">
                    {[
                      'Diagnóstico gratis',
                      'Sitio web nuevo',
                      'Rediseño',
                      'Identidad visual',
                      'Landing page',
                      'Otro',
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`wa-modal-chip${interes === opt ? ' is-active' : ''}`}
                        onClick={() => setInteres(interes === opt ? '' : opt)}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="wa-modal-field">
                  <span className="wa-modal-label">Cuéntanos más (opcional)</span>
                  <textarea
                    className="wa-modal-textarea"
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    placeholder="Un contexto rápido: presupuesto, tiempos, referencias…"
                    rows={3}
                  />
                </label>

                <div className="wa-modal-actions">
                  <button type="submit" className="wa-modal-submit">
                    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" width="20" height="20">
                      <path d="M16.003 0C7.166 0 .003 7.163.003 16c0 2.823.74 5.475 2.034 7.781L0 32l8.404-2.001A15.93 15.93 0 0 0 16.003 32C24.84 32 32 24.837 32 16S24.84 0 16.003 0z" />
                    </svg>
                    Enviar por WhatsApp
                  </button>
                  <p className="wa-modal-legal">
                    Al enviar se abre WhatsApp con tu mensaje pre-llenado.
                  </p>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
