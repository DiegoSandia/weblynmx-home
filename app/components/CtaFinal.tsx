export default function CtaFinal() {
  return (
    <section className="cta-final">
      <video className="cta-video-bg" autoPlay loop muted playsInline>
        <source src="/Hero/Hero video.mp4" type="video/mp4" />
      </video>
      <div className="cta-overlay"></div>
      <h2 className="cta-headline reveal">
        Tu negocio ya creció. Que tu presencia digital <span className="accent">lo demuestre.</span>
      </h2>
      <p className="cta-sub reveal" style={{ ['--reveal-delay' as string]: '.1s' }}>
        Empezamos con un diagnóstico gratuito. Sin presión y sin términos técnicos.
      </p>
      <div
        className="reveal"
        style={{ ['--reveal-delay' as string]: '.2s', display: 'flex', justifyContent: 'center' }}
      >
        <a href="/diagnostico" className="btn btn-primary cta-button-big magnetic">
          Obtener diagnóstico gratis <span className="arrow">→</span>
        </a>
      </div>
      <p className="cta-secondary reveal" style={{ ['--reveal-delay' as string]: '.28s' }}>
        <a href="/paquetes" className="cta-secondary-link">
          O explora las soluciones por tipo de proyecto <span aria-hidden="true">→</span>
        </a>
      </p>
      <div className="cta-badge reveal" style={{ ['--reveal-delay' as string]: '.3s' }}>
        <span className="dot"></span>
        Respondemos en menos de 2 horas
      </div>
    </section>
  );
}
