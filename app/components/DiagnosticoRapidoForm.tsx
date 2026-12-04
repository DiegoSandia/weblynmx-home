'use client';

import { useEffect, useRef, useState } from 'react';
import { waLink } from '../lib/whatsapp';
import { trackPixel } from '../lib/pixel';

const NECESIDADES = ['Sitio web nuevo', 'Rediseño', 'Identidad visual', 'Más clientes', 'No estoy seguro'];

type Status = 'idle' | 'sending' | 'ok' | 'error';
type Errors = Partial<Record<'nombre' | 'whatsapp' | 'negocio', string>>;

export default function DiagnosticoRapidoForm() {
  const [nombre, setNombre] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [negocio, setNegocio] = useState('');
  const [necesidad, setNecesidad] = useState('');
  const [enlace, setEnlace] = useState('');
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === 'ok') resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [status]);

  function validate(): boolean {
    const e: Errors = {};
    if (!nombre.trim()) e.nombre = 'Escribe tu nombre';
    if (whatsapp.replace(/\D/g, '').length < 10) e.whatsapp = 'Escribe un número de 10 dígitos';
    if (!negocio.trim()) e.negocio = 'Cuéntanos tu negocio o giro';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/diagnostico-rapido', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, whatsapp, negocio, necesidad, enlace, website }),
      });
      if (res.ok) trackPixel('Lead', { content_name: 'Diagnóstico rápido' });
      setStatus(res.ok ? 'ok' : 'error');
    } catch {
      setStatus('error');
    }
  }

  const resumen = [
    `Nombre: ${nombre.trim()}`,
    `Negocio: ${negocio.trim()}`,
    necesidad ? `Me interesa: ${necesidad}` : null,
    enlace.trim() ? `Mi sitio o Instagram: ${enlace.trim()}` : null,
  ];

  if (status === 'ok') {
    return (
      <div className="dqf-card dqf-result" role="status" ref={resultRef}>
        <span className="dqf-result-icon" aria-hidden="true">✓</span>
        <h2 className="dqf-title">Listo, {nombre.trim().split(' ')[0]}.</h2>
        <p className="dqf-sub">
          Revisamos tu negocio y te escribimos por WhatsApp en menos de 24&nbsp;h con tu diagnóstico.
        </p>
        <a
          className="btn btn-primary dqf-submit"
          href={waLink(['Hola, acabo de pedir mi *diagnóstico gratis* en weblynmx.com.', '', ...resumen])}
          target="_blank"
          rel="noopener noreferrer"
        >
          ¿Prisa? Escríbenos ahora por WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form className="dqf-card" onSubmit={submit} noValidate id="formulario">
      <h2 className="dqf-title">Pide tu diagnóstico gratis</h2>
      <p className="dqf-sub">Menos de 1 minuto. Te respondemos por WhatsApp.</p>

      <div className="dqf-fields">
        <div className="dform-field">
          <label className="dform-label required" htmlFor="dqf-nombre">Tu nombre</label>
          <input
            id="dqf-nombre"
            className={`dform-input${errors.nombre ? ' error' : ''}`}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            autoComplete="name"
            placeholder="Ej. Ana López"
            aria-invalid={!!errors.nombre}
          />
          {errors.nombre && <span className="dform-error-msg">{errors.nombre}</span>}
        </div>

        <div className="dform-field">
          <label className="dform-label required" htmlFor="dqf-wa">WhatsApp</label>
          <input
            id="dqf-wa"
            type="tel"
            inputMode="tel"
            className={`dform-input${errors.whatsapp ? ' error' : ''}`}
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            autoComplete="tel"
            placeholder="55 1234 5678"
            aria-invalid={!!errors.whatsapp}
          />
          {errors.whatsapp && <span className="dform-error-msg">{errors.whatsapp}</span>}
        </div>

        <div className="dform-field dqf-full">
          <label className="dform-label required" htmlFor="dqf-negocio">Tu negocio o giro</label>
          <input
            id="dqf-negocio"
            className={`dform-input${errors.negocio ? ' error' : ''}`}
            value={negocio}
            onChange={(e) => setNegocio(e.target.value)}
            autoComplete="organization"
            placeholder="Ej. Clínica dental en Coyoacán"
            aria-invalid={!!errors.negocio}
          />
          {errors.negocio && <span className="dform-error-msg">{errors.negocio}</span>}
        </div>

        <div className="dform-field dqf-full">
          <span className="dform-label" id="dqf-necesidad-label">¿Qué necesitas?</span>
          <div className="dform-options" role="radiogroup" aria-labelledby="dqf-necesidad-label">
            {NECESIDADES.map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={necesidad === n}
                className={`dform-pill${necesidad === n ? ' selected' : ''}`}
                onClick={() => setNecesidad(necesidad === n ? '' : n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="dform-field dqf-full">
          <label className="dform-label" htmlFor="dqf-enlace">Tu sitio web o Instagram (opcional)</label>
          <input
            id="dqf-enlace"
            className="dform-input"
            value={enlace}
            onChange={(e) => setEnlace(e.target.value)}
            placeholder="Ej. @tunegocio o tunegocio.com"
          />
        </div>

        <input
          className="dqf-hp"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {status === 'error' && (
        <p className="dqf-error" role="alert">
          No pudimos enviarlo.{' '}
          <a href={waLink(['Hola, intenté pedir mi diagnóstico en weblynmx.com pero el formulario falló.', '', ...resumen])} target="_blank" rel="noopener noreferrer">
            Mándanos tus datos por WhatsApp →
          </a>
        </p>
      )}

      <button type="submit" className="btn btn-primary dqf-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando…' : <>Recibir mi diagnóstico gratis <span className="arrow">→</span></>}
      </button>
      <p className="dqf-micro">Gratis · Sin compromiso · Respuesta en menos de 24&nbsp;h</p>
    </form>
  );
}
