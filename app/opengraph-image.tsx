import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'WeblynMX — Sitios web premium y marca digital en CDMX';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'radial-gradient(ellipse at 20% 30%, #0f2214 0%, #050505 55%), #050505',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 88px',
          fontFamily: 'sans-serif',
          color: '#F5F5F5',
        }}
      >
        {/* Top row: eyebrow + dot */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: '#8BFF61',
              boxShadow: '0 0 24px #8BFF61',
            }}
          />
          <div
            style={{
              fontSize: 22,
              fontWeight: 500,
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: '#8BFF61',
            }}
          >
            Sitios web premium · CDMX
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '0.005em',
              maxWidth: 1024,
              color: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div>Tu negocio</div>
            <div>merece verse como</div>
            <div style={{ color: '#8BFF61' }}>realmente es.</div>
          </div>
          <div
            style={{
              fontSize: 30,
              color: '#B8B8B8',
              maxWidth: 900,
              lineHeight: 1.4,
              fontWeight: 400,
              display: 'flex',
            }}
          >
            Diseñamos sitios web, identidad de marca y estrategia digital para negocios mexicanos.
          </div>
        </div>

        {/* Bottom row: logo + url */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: 32,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: '#8BFF61',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#050505',
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: '-0.02em',
              }}
            >
              W
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: '-0.01em',
                color: '#FFFFFF',
              }}
            >
              WeblynMX
            </div>
          </div>
          <div
            style={{
              fontSize: 24,
              color: '#8B8B8B',
              letterSpacing: '0.04em',
            }}
          >
            weblynmx.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
