'use client';

import { useEffect } from 'react';

export default function TransformacionSection() {
  useEffect(() => {
    const ac = new AbortController();
    const { signal } = ac;
    const frames: number[] = [];
    const observers: IntersectionObserver[] = [];

    document.querySelectorAll<HTMLElement>('.ba-wrap').forEach((wrap, idx) => {
      const orient = wrap.dataset.orient;
      const beforeWrap = wrap.querySelector<HTMLElement>('.ba-before-wrap');
      const divider = wrap.querySelector<HTMLElement>('.ba-divider');
      const handle = wrap.querySelector<HTMLElement>('.ba-handle');
      if (!beforeWrap || !divider || !handle) return;

      let pos = 50;
      let dragging = false;
      let autoDir = 1;
      let autoActive = true;
      let inView = false;

      function apply() {
        if (orient === 'h') {
          beforeWrap!.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
          divider!.style.left = pos + '%';
          handle!.style.left = pos + '%';
        } else {
          beforeWrap!.style.clipPath = `inset(0 0 ${100 - pos}% 0)`;
          divider!.style.top = pos + '%';
          handle!.style.top = pos + '%';
        }
        handle!.setAttribute('aria-valuenow', String(Math.round(pos)));
      }
      apply();

      function setFromEvent(e: PointerEvent) {
        const r = wrap.getBoundingClientRect();
        pos = orient === 'h'
          ? ((e.clientX - r.left) / r.width) * 100
          : ((e.clientY - r.top) / r.height) * 100;
        pos = Math.max(0, Math.min(100, pos));
        apply();
      }

      wrap.addEventListener('pointerdown', (e) => {
        // En touch, el slider vertical solo se arrastra desde la manija para no secuestrar el scroll.
        if (e.pointerType === 'touch' && orient === 'v' && !(e.target as Element).closest('.ba-handle')) return;
        dragging = true;
        autoActive = false;
        try { wrap.setPointerCapture(e.pointerId); } catch {}
        setFromEvent(e);
      }, { signal });
      wrap.addEventListener('pointermove', (e) => {
        if (dragging) setFromEvent(e);
      }, { signal });
      const stop = () => { dragging = false; };
      wrap.addEventListener('pointerup', stop, { signal });
      wrap.addEventListener('pointercancel', stop, { signal });

      handle.addEventListener('keydown', (e) => {
        const dec = orient === 'h' ? 'ArrowLeft' : 'ArrowUp';
        const inc = orient === 'h' ? 'ArrowRight' : 'ArrowDown';
        if (e.key !== dec && e.key !== inc) return;
        e.preventDefault();
        autoActive = false;
        pos = Math.max(0, Math.min(100, pos + (e.key === inc ? 5 : -5)));
        apply();
      }, { signal });

      let last = performance.now();
      const io = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView && autoActive) {
          last = performance.now();
          frames[idx] = requestAnimationFrame(autoTick);
        }
      });
      io.observe(wrap);
      observers.push(io);

      function autoTick(now: number) {
        const dt = (now - last) / 1000;
        last = now;
        if (!autoActive || !inView) return;
        pos += autoDir * 8 * dt;
        if (pos > 65) { pos = 65; autoDir = -1; }
        if (pos < 35) { pos = 35; autoDir = 1; }
        apply();
        frames[idx] = requestAnimationFrame(autoTick);
      }
    });

    return () => {
      ac.abort();
      observers.forEach((o) => o.disconnect());
      frames.forEach((f) => cancelAnimationFrame(f));
    };
  }, []);

  return (
    <section id="transformacion" className="ba-section">
      <div className="section-wrap">
        <div className="section-header reveal">
          <span className="eyebrow">Antes y después</span>
          <h2 className="section-title" style={{ marginTop: '1rem' }}>
            Así se ve la <span className="accent">diferencia.</span>
          </h2>
          <p className="ba-subtitle">Ejemplos de rediseño: el mismo contenido, otra percepción. Arrastra la línea para comparar.</p>
        </div>

        <div className="ba-grid">
          <figure className="ba-item ba-item--wide reveal">
            <div className="ba-wrap ba-horizontal" id="ba1" data-orient="h">
              <img
                className="ba-img ba-after-img"
                src="/antesydespues/despues-landing.webp"
                alt="Después: landing page rediseñada con diseño premium y llamada a la acción clara"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
              />
              <div className="ba-before-wrap">
                <img
                  className="ba-img ba-before-img"
                  src="/antesydespues/antes-landing.webp"
                  alt="Antes: landing page original del mismo negocio"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="ba-label ba-label-before">Antes</span>
              <span className="ba-label ba-label-after">Después</span>
              <div className="ba-divider"></div>
              <div
                className="ba-handle"
                data-magnetic-skip
                role="slider"
                tabIndex={0}
                aria-label="Comparar antes y después de la landing"
                aria-orientation="horizontal"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={50}
              >← →</div>
            </div>
            <figcaption className="ba-caption"><strong>Landing page.</strong> La percepción lo cambia todo.</figcaption>
          </figure>

          <figure className="ba-item ba-item--tall reveal" style={{ ['--reveal-delay' as string]: '.12s' }}>
            <div className="ba-wrap ba-vertical" id="ba2" data-orient="v">
              <img
                className="ba-img ba-after-img"
                src="/antesydespues/despues-menu.webp"
                alt="Después: menú digital del restaurante con diseño premium"
                width={941}
                height={1672}
                loading="lazy"
                decoding="async"
              />
              <div className="ba-before-wrap">
                <img
                  className="ba-img ba-before-img"
                  src="/antesydespues/antes-menu.webp"
                  alt="Antes: menú impreso original del restaurante"
                  width={941}
                  height={1672}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="ba-label ba-label-before">Antes</span>
              <span className="ba-label ba-label-after">Después</span>
              <div className="ba-divider"></div>
              <div
                className="ba-handle"
                data-magnetic-skip
                role="slider"
                tabIndex={0}
                aria-label="Comparar antes y después del menú"
                aria-orientation="vertical"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={50}
              >↕</div>
            </div>
            <figcaption className="ba-caption"><strong>Menú de restaurante.</strong> Hasta un menú comunica quién eres.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
