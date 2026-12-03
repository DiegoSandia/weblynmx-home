import type { Metadata } from 'next';
import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Cursor from '../components/Cursor';
import RevealObserver from '../components/RevealObserver';
import BlogSearch from '../components/BlogSearch';
import {
  getAllPosts,
  getFeaturedPosts,
  getRecentPosts,
  getPostsByCategory,
  CATEGORIES,
  CATEGORY_ORDER,
  formatDate,
} from '../lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Guías, comparativas y recursos sobre diseño web premium y presencia digital para negocios en México.',
  alternates: { canonical: '/blog' },
};

const CATEGORY_DESC: Record<string, string> = {
  precios:
    'Cuánto cuesta una web, una landing o un rediseño. Rangos reales en MXN.',
  'por-industria':
    'Recomendaciones específicas según el giro de tu negocio.',
  comparativas:
    'Decide entre opciones sin que te vendan humo.',
  problemas:
    'Errores frecuentes que te están costando ventas y cómo resolverlos.',
  guias:
    'Conceptos clave de diseño web explicados sin tecnicismos.',
  general:
    'Otros artículos sobre presencia digital y branding.',
};

// Íconos por categoría (SVG inline — sin dependencias)
const CATEGORY_ICONS: Record<string, string> = {
  precios: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  'por-industria':
    'M3 21h18M5 21V7l7-4 7 4v14M9 9h1M9 13h1M9 17h1M14 9h1M14 13h1M14 17h1',
  comparativas: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  problemas:
    'M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01',
  guias: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',
  general: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
};

export default function BlogPage() {
  const allPosts = getAllPosts();
  const featured = getFeaturedPosts();
  const recent = getRecentPosts(9);
  const byCategory = getPostsByCategory();
  const total = allPosts.length;

  const orderedCategories = [
    ...CATEGORY_ORDER.filter((c) => byCategory[c]?.length > 0),
    ...Object.keys(byCategory).filter(
      (c) => !CATEGORY_ORDER.includes(c) && byCategory[c]?.length > 0
    ),
  ];

  return (
    <>
      <Cursor />
      <RevealObserver />
      <Nav />

      <main className="blog-main">
        <div className="section-wrap">
          {/* ── HERO + BUSCADOR ─────────────────────── */}
          <header className="blog-hero-v2">
            <span className="eyebrow">Blog WeblynMX</span>
            <h1 className="blog-hero-title">
              Todo lo que necesitas para
              <br />
              <span className="accent">decidir mejor.</span>
            </h1>
            <p className="blog-hero-sub">
              {total} artículos sobre diseño web, precios, estrategia y presencia
              digital para dueños de negocio en México.
            </p>

            <BlogSearch allPosts={allPosts} />
          </header>

          {/* ── FEATURED / EMPIEZA POR AQUÍ ─────────── */}
          {featured.length > 0 && (
            <section className="blog-featured reveal">
              <div className="blog-section-header-v2">
                <div>
                  <span className="eyebrow">Empieza por aquí</span>
                  <h2 className="blog-section-title-v2">
                    Los <span className="accent">6 imprescindibles</span> del blog
                  </h2>
                </div>
                <p className="blog-section-hint">
                  Los que más ayudan a decidir si contratar una agencia y qué esperar.
                </p>
              </div>

              <div className="blog-featured-grid">
                {featured.map((post, i) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className={`blog-featured-card${i === 0 ? ' is-hero' : ''}`}
                  >
                    <div className="blog-featured-card-inner">
                      <span className="blog-featured-cat">
                        {CATEGORIES[post.category] ?? post.category}
                      </span>
                      <h3 className="blog-featured-title">{post.title}</h3>
                      <p className="blog-featured-desc">{post.description}</p>
                      <span className="blog-featured-cta">
                        Leer artículo <span className="arrow">→</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* ── EXPLORAR POR CATEGORÍA ──────────────── */}
          <section className="blog-explore reveal">
            <div className="blog-section-header-v2">
              <div>
                <span className="eyebrow">Explora por tema</span>
                <h2 className="blog-section-title-v2">
                  ¿Qué te <span className="accent">interesa saber?</span>
                </h2>
              </div>
              <p className="blog-section-hint">
                6 categorías con contenido específico por tipo de duda.
              </p>
            </div>

            <div className="blog-cat-cards">
              {orderedCategories.map((cat) => (
                <Link
                  key={cat}
                  href={`/blog/tema/${cat}`}
                  className="blog-cat-card"
                >
                  <div className="blog-cat-card-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={CATEGORY_ICONS[cat] ?? CATEGORY_ICONS.general} />
                    </svg>
                  </div>
                  <h3 className="blog-cat-card-title">
                    {CATEGORIES[cat] ?? cat}
                  </h3>
                  <p className="blog-cat-card-desc">{CATEGORY_DESC[cat] ?? ''}</p>
                  <div className="blog-cat-card-foot">
                    <span className="blog-cat-card-count">
                      {byCategory[cat].length}{' '}
                      {byCategory[cat].length === 1 ? 'artículo' : 'artículos'}
                    </span>
                    <span className="blog-cat-card-arrow" aria-hidden="true">→</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── ÚLTIMOS PUBLICADOS ──────────────────── */}
          <section className="blog-recent reveal">
            <div className="blog-section-header-v2">
              <div>
                <span className="eyebrow">Recién publicados</span>
                <h2 className="blog-section-title-v2">
                  Lo más <span className="accent">nuevo del blog</span>
                </h2>
              </div>
              <Link href="/blog/tema/todos" className="blog-see-all">
                Ver los {total} <span className="arrow">→</span>
              </Link>
            </div>

            <div className="blog-recent-grid">
              {recent.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="blog-recent-card"
                >
                  <span className="blog-recent-cat">
                    {CATEGORIES[post.category] ?? post.category}
                  </span>
                  <h3 className="blog-recent-title">{post.title}</h3>
                  <p className="blog-recent-desc">{post.description}</p>
                  <span className="blog-recent-date">{formatDate(post.date)}</span>
                </Link>
              ))}
            </div>
          </section>

          {/* ── CTA FINAL ───────────────────────────── */}
          <section className="blog-final-cta reveal">
            <h2 className="blog-final-title">
              ¿Ya tienes claro lo que{' '}
              <span className="accent">tu negocio necesita?</span>
            </h2>
            <p className="blog-final-sub">
              Haz el diagnóstico gratuito y te decimos qué paquete es el correcto.
            </p>
            <div className="blog-final-btns">
              <Link href="/diagnostico" className="btn btn-primary magnetic">
                Obtener diagnóstico <span className="arrow">→</span>
              </Link>
              <Link href="/paquetes" className="btn btn-outline magnetic">
                Ver paquetes
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
