export default function Footer() {
  return (
    <footer>
      <div className="footer-logo">
        <img src="/icono-96.webp" alt="" width={28} height={28} className="footer-logo-img" />
        <span>WeblynMX</span>
      </div>
      <nav className="footer-socials" aria-label="Secciones">
        <a href="/diagnostico">Diagnóstico gratis</a>
        <a href="/paquetes">Paquetes</a>
        <a href="/nosotros">Nosotros</a>
        <a href="/blog">Blog</a>
      </nav>
      <div className="footer-socials">
        <a href="https://www.instagram.com/weblynmx" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="https://wa.me/525541426190?text=Hola%2C%20mi%20presencia%20digital%20no%20refleja%20el%20nivel%20real%20de%20mi%20negocio%20y%20quiero%20verla%20m%C3%A1s%20profesional%20y%20confiable.%20%C2%BFMe%20ayudan%20con%20un%20diagn%C3%B3stico%20gratis%3F" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href="mailto:weblynmx@gmail.com">weblynmx@gmail.com</a>
      </div>
      <div>© {new Date().getFullYear()} WeblynMX · CDMX, México</div>
    </footer>
  );
}
