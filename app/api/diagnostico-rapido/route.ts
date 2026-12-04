import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { escapeHtml } from '../../lib/escape-html';

const MAX = 300;
const clean = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, MAX) : '');

function waReplyLink(phone: string, nombre: string) {
  let digits = phone.replace(/\D/g, '');
  if (digits.length === 10) digits = `52${digits}`;
  const text = encodeURIComponent(`Hola ${nombre}, soy Diego de WeblynMX. Recibí tu solicitud de diagnóstico.`);
  return `https://wa.me/${digits}?text=${text}`;
}

function buildHtml(d: Record<string, string>) {
  const row = (label: string, val: string) => `
    <tr>
      <td style="padding:10px 16px;font-size:12px;color:#888;white-space:nowrap;width:150px;vertical-align:top;border-bottom:1px solid rgba(255,255,255,0.04);">${label}</td>
      <td style="padding:10px 16px;font-size:13px;color:#e8e8e8;border-bottom:1px solid rgba(255,255,255,0.04);">${escapeHtml(val) || '—'}</td>
    </tr>`;

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Diagnóstico rápido</title></head>
  <body style="margin:0;padding:0;background:#0B0B0B;font-family:Arial,sans-serif;color:#F5F5F5;">
  <div style="max-width:600px;margin:0 auto;padding:32px 16px;">
    <div style="text-align:center;margin-bottom:24px;">
      <div style="display:inline-block;background:#8BFF61;color:#0B0B0B;font-size:11px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;padding:5px 16px;border-radius:999px;margin-bottom:14px;">WeblynMX</div>
      <h1 style="font-size:22px;font-weight:700;color:#F5F5F5;margin:0 0 4px;">Nuevo diagnóstico rápido</h1>
      <p style="font-size:13px;color:#888;margin:0;">De: <strong style="color:#8BFF61;">${escapeHtml(d.negocio)}</strong></p>
    </div>
    <div style="background:#111;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,0.06);margin-bottom:20px;">
      <table style="width:100%;border-collapse:collapse;">
        ${row('Nombre', d.nombre)}
        ${row('WhatsApp', d.whatsapp)}
        ${row('Negocio / giro', d.negocio)}
        ${row('Qué necesita', d.necesidad)}
        ${row('Sitio o Instagram', d.enlace)}
      </table>
    </div>
    <div style="text-align:center;">
      <a href="${escapeHtml(waReplyLink(d.whatsapp, d.nombre))}" style="display:inline-block;background:#25D366;color:#0B0B0B;font-weight:700;font-size:14px;padding:12px 22px;border-radius:999px;text-decoration:none;">Responder por WhatsApp</a>
    </div>
    <p style="text-align:center;font-size:11px;color:#444;margin-top:24px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.06);">Enviado desde weblynmx.com/diagnostico</p>
  </div></body></html>`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Campo trampa: los humanos no lo ven; si viene lleno es un bot.
    if (clean(body.website)) return NextResponse.json({ ok: true });

    const data = {
      nombre: clean(body.nombre),
      whatsapp: clean(body.whatsapp),
      negocio: clean(body.negocio),
      necesidad: clean(body.necesidad),
      enlace: clean(body.enlace),
    };

    if (!data.nombre || !data.negocio || data.whatsapp.replace(/\D/g, '').length < 10) {
      return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('[api/diagnostico-rapido] RESEND_API_KEY no está definida');
      return NextResponse.json({ ok: false, error: 'missing_key' }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from: process.env.FROM_EMAIL || 'onboarding@resend.dev',
      to: 'WeblynMx@gmail.com',
      subject: `Diagnóstico rápido · ${data.negocio}`,
      html: buildHtml(data),
    });

    if (result.error) {
      console.error('[api/diagnostico-rapido] Resend error:', JSON.stringify(result.error));
      return NextResponse.json({ ok: false, error: result.error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[api/diagnostico-rapido] Exception:', msg);
    return NextResponse.json({ ok: false, error: 'server' }, { status: 500 });
  }
}
