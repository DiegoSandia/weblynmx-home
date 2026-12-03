import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Nav from '../../../components/Nav';
import Footer from '../../../components/Footer';
import Cursor from '../../../components/Cursor';
import RevealObserver from '../../../components/RevealObserver';
import {
  getPostsInCategory,
  getAllPosts,
  CATEGORIES,
  CATEGORY_ORDER,
  formatDate,
} from '../../../lib/blog';

interface Props {
  params: Promise<{ category: string }>;
}

// Genera rutas estáticas para cada categoría + "todos"
export async function generateStaticParams() {
  const cats = Object.keys(CATEGORIES);
  return [...cats.map((c) => ({ category: c })), { category: 'todos' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (category === 'todos') {
    return {
      title: 'Todos los artículos del blog',
      description: 'Todos los artículos del blog de WeblynMX sobre diseño web, precios y presencia digital.',
      alternates: { canonical: '/blog/tema/todos' },
    };
  }
  const label = CATEGORIES[category];
  if (!label) return {};
  return {
    title: `${label} · Blog`,
    description: `Artículos sobre ${label.toLowerCase()} en el blog de WeblynMX.`,
    alternates: { canonical: `/blog/tema/${category}` },
  };
}

const CATEGORY_DESC: Record<string, string> = {
  precios:
    'Cuánto cuesta una web, una landing o un rediseño. Rangos reales en MXN, sin sorpresas.',
  'por-industria':
    'Recomendaciones concretas según el giro de tu negocio: restaurantes, dentistas, abogados y más.',
  comparativas:
    'Decide entre opciones sin que te vendan humo — WordPress vs Next, agencia vs freelancer y más.',
  problemas:
    'Errores frecuentes que le están costando ventas a los negocios en México y cómo resolverlos.',
  guias:
    'Conceptos clave de diseño web y presencia digital explicados sin tecnicismos.',
  general:
    'Otros artículos sobre presencia digital, branding y estrategia.',
};

export default async function BlogCategoryPage({ params }: Props) {
  const { category } = await params;
  const isAll = category === 'todos';

  const posts = isAll ? getAllPosts() : getPostsInCategory(category);
  if (!isAll && !CATEGORIES[category]) notFound();
  if (posts.length === 0 && !isAll) notFound();

  const title = isAll ? 'Todos los artículos' : CATEGORIES[category];
  const desc = isAll
    ? 'El catálogo completo. Todos los artículos publicados hasta hoy.'
    : CATEGORY_DESC[category] ?? '';

  return (
    <>
      <Cursor />
      <RevealObserver />
      <Nav />

      <main className="blog-main">
        <div className="section-wrap">
          <Link href="/blog" className="article-back">
            ← Volver al blog
          </Link>

          <header className="blog-cat-hero">
            <span className="eyebrow">
              {isAll ? 'Catálogo completo' : 'Categoría'}
            </span>
            <h1 className="blog-cat-hero-title">{title}</h1>
            {desc && <p className="blog-cat-hero-desc">{desc}</p>}
            <p className="blog-cat-hero-count">
              {posts.length} {posts.length === 1 ? 'artículo' : 'artículos'}
            </p>
          </header>

          {/* Pills de otras categorías */}
          {!isAll && (
            <nav className="blog-cat-pills" aria-label="Otras categorías">
              <Link href="/blog/tema/todos" className="blog-cat-pill-v2">
                Todos
              </Link>
              {CATEGORY_ORDER.filter((c) => c !== category).map((c) => (
                <Link key={c} href={`/blog/tema/${c}`} className="blog-cat-pill-v2">
                  {CATEGORIES[c]}
                </Link>
              ))}
            </nav>
          )}

          <div className="blog-recent-grid" style={{ marginTop: '2.4rem' }}>
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="blog-recent-card"
              >
                {isAll && (
                  <span className="blog-recent-cat">
                    {CATEGORIES[p.category] ?? p.category}
                  </span>
                )}
                <h3 className="blog-recent-title">{p.title}</h3>
                <p className="blog-recent-desc">{p.description}</p>
                <span className="blog-recent-date">{formatDate(p.date)}</span>
              </Link>
            ))}
          </div>

          {/* CTA por categoría */}
          <section className="blog-final-cta reveal" style={{ marginTop: '4rem' }}>
            <h2 className="blog-final-title">
              {category === 'precios'
                ? <>¿Ya tienes idea del presupuesto que <span className="accent">necesitas invertir?</span></>
                : <>¿Ya tienes claro lo que <span className="accent">tu negocio necesita?</span></>}
            </h2>
            <p className="blog-final-sub">
              {category === 'precios'
                ? 'Ve nuestros paquetes con precios claros — sin cotizaciones ni "depende".'
                : 'Haz el diagnóstico gratuito y te decimos qué paquete es el correcto para ti.'}
            </p>
            <div className="blog-final-btns">
              {category === 'precios' ? (
                <>
                  <Link href="/paquetes" className="btn btn-primary magnetic">
                    Ver paquetes con precios <span className="arrow">→</span>
                  </Link>
                  <Link href="/diagnostico" className="btn btn-outline magnetic">
                    Diagnóstico gratis
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/diagnostico" className="btn btn-primary magnetic">
                    Obtener diagnóstico <span className="arrow">→</span>
                  </Link>
                  <Link href="/paquetes" className="btn btn-outline magnetic">
                    Ver paquetes
                  </Link>
                </>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
