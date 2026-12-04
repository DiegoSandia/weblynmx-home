'use client';

import { Fragment, useEffect, useRef } from 'react';

const HEADLINE = 'Sitios web que hacen que tu negocio se vea'.split(' ');
const HEADLINE_ACCENT = 'tan bueno como es.'.split(' ');
const wordDelay = (i: number) => `${0.15 + i * 0.05}s`;

const SHOWCASE = [
  { src: 'elevate', alt: 'Sitio premium para clínica dental' },
  { src: 'casa-aurelio', alt: 'Menú digital para restaurante' },
  { src: 'summit', alt: 'Landing page para bienes raíces' },
  { src: 'wedding', alt: 'Invitación digital para boda' },
  { src: 'spa', alt: 'Sitio premium para spa' },
  { src: 'gym', alt: 'Landing page para gimnasio' },
  { src: 'despacho-legal', alt: 'Identidad de marca para despacho legal' },
];
const COL_A = [SHOWCASE[0], SHOWCASE[1], SHOWCASE[2], SHOWCASE[3]];
const COL_B = [SHOWCASE[4], SHOWCASE[5], SHOWCASE[6], SHOWCASE[1]];

function ShowcaseCard({ item }: { item: (typeof SHOWCASE)[number] }) {
  return (
    <figure className="hs-card">
      <img src={`/Proyectos/thumbs/${item.src}.webp`} alt={item.alt} width={720} height={405} loading="lazy" decoding="async" />
    </figure>
  );
}

function makeGlowSprite(dpr: number) {
  const size = Math.ceil(64 * dpr);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const half = size / 2;
  const grad = g.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(139,255,97,1)');
  grad.addColorStop(0.12, 'rgba(139,255,97,0.92)');
  grad.addColorStop(0.2, 'rgba(139,255,97,0.35)');
  grad.addColorStop(1, 'rgba(139,255,97,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    let mouseX = -9999, mouseY = -9999;
    let mx = -9999, my = -9999;
    let particles: { x: number; y: number; vx: number; vy: number; r: number; pulse: number }[] = [];
    let animId = 0;
    let running = false;
    let inView = true;
    let sprite = makeGlowSprite(1);

    function initParticles() {
      const isMobile = w < 720;
      const max = isMobile ? 40 : 110;
      const min = isMobile ? 24 : 60;
      const divisor = isMobile ? 22000 : 12000;
      const count = Math.min(max, Math.max(min, Math.floor((w * h) / divisor)));
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.9,
          vy: (Math.random() - 0.5) * 0.9,
          r: 1.5 + Math.random() * 2.2,
          pulse: Math.random() * Math.PI * 2,
        });
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas!.offsetWidth;
      h = canvas!.offsetHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      sprite = makeGlowSprite(dpr);
      initParticles();
    }

    const MAX_DIST = 180;
    const MAX_DIST_SQ = MAX_DIST * MAX_DIST;
    const MOUSE_RADIUS = 280;

    function draw() {
      ctx!.clearRect(0, 0, w, h);

      mx += (mouseX - mx) * 0.1;
      my += (mouseY - my) * 0.1;

      if (mouseX > -1000) {
        const g = ctx!.createRadialGradient(mx, my, 0, mx, my, MOUSE_RADIUS);
        g.addColorStop(0, 'rgba(139,255,97,0.22)');
        g.addColorStop(0.4, 'rgba(139,255,97,0.08)');
        g.addColorStop(1, 'rgba(139,255,97,0)');
        ctx!.fillStyle = g;
        ctx!.fillRect(0, 0, w, h);
      }

      const cg = ctx!.createRadialGradient(0, h, 0, 0, h, w * 0.65);
      cg.addColorStop(0, 'rgba(139,255,97,0.07)');
      cg.addColorStop(1, 'rgba(139,255,97,0)');
      ctx!.fillStyle = cg;
      ctx!.fillRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += 0.025;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        if (mouseX > -1000) {
          const dx = mx - p.x, dy = my - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_RADIUS && dist > 1) {
            p.x += (dx / dist) * (1 - dist / MOUSE_RADIUS) * 0.55;
            p.y += (dy / dist) * (1 - dist / MOUSE_RADIUS) * 0.55;
          }
        }
      }

      ctx!.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < MAX_DIST_SQ) {
            ctx!.strokeStyle = `rgba(139,255,97,${(1 - Math.sqrt(d2) / MAX_DIST) * 0.5})`;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }
      }

      for (const p of particles) {
        const size = (p.r + Math.sin(p.pulse) * 0.7) * 10;
        ctx!.drawImage(sprite, p.x - size / 2, p.y - size / 2, size, size);
      }

      animId = requestAnimationFrame(draw);
    }

    function sync() {
      const shouldRun = inView && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        animId = requestAnimationFrame(draw);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(animId);
      }
    }

    const hero = canvas.parentElement!;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    const onLeave = () => { mouseX = -9999; mouseY = -9999; };
    const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', sync);
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    io.observe(hero);
    resize();
    sync();

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', sync);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      io.disconnect();
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section className="hero hero--showcase" id="top">
      <div className="hero-fallback"></div>
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/Hero/poster.webp"
        aria-hidden="true"
      >
        <source src="/Hero/hero-mobile.mp4" type="video/mp4" media="(max-width: 720px) and (orientation: portrait)" />
        <source src="/Hero/hero-720.mp4" type="video/mp4" />
      </video>
      <canvas className="hero-canvas" id="hero-canvas" ref={canvasRef} aria-hidden="true"></canvas>
      <div className="hero-vignette"></div>

      <div className="hero-grid">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow">Sitios web premium · Marca digital · CDMX</span>
          </div>
          <h1 className="hero-headline" id="hero-headline">
            {HEADLINE.map((word, i) => (
              <Fragment key={i}>
                <span className="word" style={{ animationDelay: wordDelay(i) }}>{word}</span>{' '}
              </Fragment>
            ))}
            {HEADLINE_ACCENT.map((word, i) => (
              <Fragment key={`a${i}`}>
                <span className="word accent" style={{ animationDelay: wordDelay(HEADLINE.length + i) }}>{word}</span>{' '}
              </Fragment>
            ))}
          </h1>
          <p className="hero-claim">
            Diseñamos <strong>sitios web</strong>, <strong>identidad visual</strong> y <strong>sistemas de contacto</strong> que ayudan a convertir visitas en mensajes, citas o cotizaciones.
          </p>
          <div className="hero-ctas">
            <a href="/diagnostico" className="btn btn-primary magnetic">
              Obtener diagnóstico gratis <span className="arrow">→</span>
            </a>
            <a href="#transformacion" className="hero-secondary-link hero-ctas-link">
              Ver el antes y después <span aria-hidden="true">↓</span>
            </a>
          </div>
          <ul className="hero-facts">
            <li><strong>Desde $6,500</strong> MXN</li>
            <li>Primera versión en <strong>7–14 días</strong></li>
            <li>Diagnóstico <strong>gratis</strong> en 24&nbsp;h</li>
          </ul>
        </div>

        <div className="hero-showcase" aria-hidden="true">
          <div className="hs-stage">
            {[COL_A, COL_B].map((col, c) => (
              <div className={`hs-col hs-col--${c === 0 ? 'up' : 'down'}`} key={c}>
                <div className="hs-track">
                  {[...col, ...col].map((item, i) => <ShowcaseCard item={item} key={i} />)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hs-strip" aria-hidden="true">
          <div className="hs-strip-track">
            {[...SHOWCASE, ...SHOWCASE].map((item, i) => <ShowcaseCard item={item} key={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
