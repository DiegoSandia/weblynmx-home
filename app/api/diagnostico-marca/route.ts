import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { escapeHtml } from '../../lib/escape-html';

function buildHtml(d: Record<string, string>) {
  const row = (label: string, val: string) => `
    <tr>
      <td style="padding:10px 16px;font-size:12px;color:#888;white-space:nowrap;width:180px;vertical-align:top;border-bottom:1px solid rgba(255,255,255,0.04);">${label}</td>
      <td style="padding:10px 16px;font-size:13px;color:#e8e8e8;border-bottom:1px solid rgba(255,255,255,0.04);">${escapeHtml(val) || '—'}</td>
    </tr>`;

  const section = (title: string, rows: string) => `
    <div style="margin-bottom:20px;">
      <div style="background:#111;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,0.06);">
        <div style="background:#0d0d0d;padding:12px 16px;border-bottom:1px solid rgba(255,255,255,0.06);">
          <span style="font-size:10px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#8BFF61;">${title}</span>
        </div>
        <table style="width:100%;border-collapse:collapse;">${rows}</table>
      </div>
    </div>`;

  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Diagnóstico de Marca</title></head>
  <body style="margin:0;padding:0;background:#0B0B0B;font-family:Arial,sans-serif;color:#F5F5F5;">
  <div style="max-width:600px;margin:0 auto;padding:32px 16px;">
    <div style="text-align:center;margin-bottom:28px;">
      <div style="display:inline-block;background:#8BFF61;color:#0B0B0B;font-size:11px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;padding:5px 16px;border-radius:999px;margin-bottom:14px;">WeblynMX</div>
      <h1 style="font-size:22px;font-weight:700;color:#F5F5F5;margin:0 0 4px;">Nuevo Diagnóstico de Marca</h1>
      <p style="font-size:13px;color:#888;margin:0;">De: <strong style="color:#8BFF61;">${escapeHtml(d.nombreNegocio) || 'Sin nombre'}</strong></p>
    </div>
    ${section('Datos de contacto',
      row('Nombre completo', d.nombreCompleto) +
      row('Nombre del negocio', d.nombreNegocio) +
      row('Giro / Industria', d.giro) +
      row('Ciudad', d.ciudad) +
      row('Instagram', d.instagram) +
      row('Sitio web actual', d.sitioWeb)
    )}
    ${section('Identidad de marca',
      row('¿Cómo describirías tu marca?', d.descripcionMarca) +
      row('¿Qué percepción quieres transmitir?', d.percepcion) +
      row('¿Qué marcas te inspiran?', d.marcasInspiran) +
      row('Problema con la imagen actual', d.problemaImagen)
    )}
    ${section('Tu negocio y cliente',
      row('¿Qué hace diferente tu negocio?', d.diferenciador) +
      row('¿Quién es tu cliente ideal?', d.clienteIdeal) +
      row('¿Qué dudas tiene antes de comprarte?', d.dudasCliente)
    )}
    ${section('Objetivo y presupuesto',
      row('Objetivo principal', d.objetivo) +
      row('Presupuesto aproximado', d.presupuesto) +
      row('Comentarios finales', d.comentarios)
    )}
    <p style="text-align:center;font-size:11px;color:#444;margin-top:24px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.06);">Diagnóstico enviado desde weblynmx.com</p>
  </div></body></html>`;
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('[api/diagnostico-marca] RESEND_API_KEY no está definida en las variables de entorno');
      return NextResponse.json({ ok: false, error: 'missing_key' }, { status: 500 });
    }

    const data = await req.json();
    const resend = new Resend(apiKey);

    const from = process.env.FROM_EMAIL || 'onboarding@resend.dev';

    const result = await resend.emails.send({
      from,
      to: 'WeblynMx@gmail.com',
      subject: `Diagnóstico de Marca · ${data.nombreNegocio || 'Nuevo lead'}`,
      html: buildHtml(data),
    });

    if (result.error) {
      console.error('[api/diagnostico-marca] Resend error:', JSON.stringify(result.error));
      return NextResponse.json({ ok: false, error: result.error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[api/diagnostico-marca] Exception:', msg);
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
