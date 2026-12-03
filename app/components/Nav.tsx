'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion, type Variants } from 'framer-motion';

const LINKS = [
  { href: '/paquetes',    label: 'Paquetes',    num: '01' },
  { href: '/diagnostico', label: 'Diagnóstico', num: '02' },
  { href: '/nosotros',    label: 'Nosotros',    num: '03' },
  { href: '/blog',        label: 'Blog',        num: '04' },
];

const WA_LINK = 'https://wa.me/525541426190?text=Hola%2C%20mi%20presencia%20digital%20no%20refleja%20el%20nivel%20real%20de%20mi%20negocio%20y%20quiero%20verla%20m%C3%A1s%20profesional%20y%20confiable.%20%C2%BFMe%20ayudan%20con%20un%20diagn%C3%B3stico%20gratis%3F';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  // Scroll style on the bar
  useEffect(() => {
    const nav = document.getElementById('nav');
    if (!nav) return;
    function update() {
      nav!.classList.toggle('scrolled', window.scrollY > 60);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Body scroll lock when overlay is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // ESC to close
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const easeOut = [0.16, 1, 0.3, 1] as const;
  const easeInOut = [0.65, 0, 0.35, 1] as const;

  const overlayVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: easeOut,
        when: 'beforeChildren',
        staggerChildren: 0.08,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: easeInOut,
        when: 'afterChildren',
        staggerChildren: 0.04,
        staggerDirection: -1,
      },
    },
  };

  const linkVariants: Variants = {
    hidden: { opacity: 0, y: 50, rotateX: -25 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 0.75, ease: easeOut },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.25 } },
  };

  return (
    <>
      <nav className={`nav nav-minimal${open ? ' is-open' : ''}`} id="nav">
        <a href="/" className="nav-logo" aria-label="WeblynMX inicio">
          <img src="/icono-96.webp" alt="" className="nav-logo-img" width={96} height={96} />
          <span>WeblynMX</span>
        </a>

        <div className="nav-actions">
          <a href="/diagnostico" className="nav-cta">
            Diagnóstico<span className="nav-cta-long"> gratis</span> <span aria-hidden="true">→</span>
          </a>
          <button
            className="nav-menu-btn"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="nav-menu-text">{open ? 'Cerrar' : 'Menú'}</span>
            <span className="nav-menu-icon" aria-hidden="true">
              <span className={`nav-menu-bar${open ? ' is-open' : ''}`} />
              <span className={`nav-menu-bar${open ? ' is-open' : ''}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-overlay"
            variants={overlayVariants}
            initial={reduce ? { opacity: 0 } : 'hidden'}
            animate={reduce ? { opacity: 1 } : 'visible'}
            exit={reduce ? { opacity: 0 } : 'exit'}
            aria-modal="true"
            role="dialog"
          >
            <div className="nav-overlay-aura" aria-hidden="true" />

            <div className="nav-overlay-inner">
              <motion.div className="nav-overlay-top" variants={linkVariants}>
                <span className="eyebrow">Navegación</span>
              </motion.div>

              <ul className="nav-overlay-links">
                {LINKS.map((l) => (
                  <motion.li key={l.href} variants={linkVariants} className="nav-overlay-item">
                    <a
                      href={l.href}
                      className="nav-overlay-link"
                      onClick={() => setOpen(false)}
                    >
                      <span className="nav-overlay-num">{l.num}</span>
                      <span className="nav-overlay-label">{l.label}</span>
                      <span className="nav-overlay-arrow" aria-hidden="true">→</span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div className="nav-overlay-foot" variants={linkVariants}>
                <div className="nav-overlay-cta-group">
                  <a
                    href="/diagnostico"
                    className="btn btn-primary magnetic nav-overlay-cta"
                    onClick={() => setOpen(false)}
                  >
                    Obtener diagnóstico gratis <span className="arrow">→</span>
                  </a>
                  <a
                    href={WA_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-overlay-wa"
                  >
                    Escribir por WhatsApp
                  </a>
                </div>
                <div className="nav-overlay-meta">
                  <span>WeblynMX · CDMX</span>
                  <a href="mailto:weblynmx@gmail.com">weblynmx@gmail.com</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
