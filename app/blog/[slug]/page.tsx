import type { Metadata } from 'next';
import Link from 'next/link';
import { marked } from 'marked';
import { notFound } from 'next/navigation';
import Nav from '../../components/Nav';
import Footer from '../../components/Footer';
import Cursor from '../../components/Cursor';
import {
  getPostBySlug,
  getAllPosts,
  getRelatedPosts,
  readingTimeMinutes,
  formatDate,
  CATEGORIES,
} from '../../lib/blog';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  const description = post.meta.ogDescription || post.meta.description;
  const published = toIso(post.meta.date);
  return {
    title: post.meta.title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: 'article',
      url: `/blog/${slug}`,
      title: post.meta.title,
      description,
      siteName: 'WeblynMX',
      locale: 'es_MX',
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
      ...(published && { publishedTime: published }),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.meta.title,
      description,
      images: ['/opengraph-image'],
    },
  };
}

function splitBeforeNthH2(html: string, n: number): [string, string] {
  let idx = -1;
  for (let i = 0; i < n; i++) {
    idx = html.indexOf('<h2', idx + 1);
    if (idx === -1) return [html, ''];
  }
  return [html.slice(0, idx), html.slice(idx)];
}

function toIso(date: unknown): string | undefined {
  if (!date) return undefined;
  const d = new Date(date as string);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const html = await marked(post.content);
  const minutes = readingTimeMinutes(post.content);
  const relatedAll = getRelatedPosts(slug, post.meta.category, 5);
  const related = relatedAll.slice(0, 3);
  const inlineRelated = relatedAll.slice(3, 5);
  const [htmlTop, htmlBottom] = splitBeforeNthH2(html, 3);
  const catLabel = CATEGORIES[post.meta.category] ?? post.meta.category;
  const published = toIso(post.meta.date);
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.meta.title,
    description: post.meta.description,
    ...(published && { datePublished: published, dateModified: published }),
    mainEntityOfPage: `https://www.weblynmx.com/blog/${slug}`,
    image: 'https://www.weblynmx.com/opengraph-image',
    inLanguage: 'es-MX',
    author: { '@type': 'Person', name: 'Diego Sánchez', url: 'https://www.weblynmx.com/nosotros' },
    publisher: {
      '@type': 'Organization',
      name: 'WeblynMX',
      logo: { '@type': 'ImageObject', url: 'https://www.weblynmx.com/logo-512.png' },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
      />
      <Cursor />
      <Nav />

      <main className="article-main">
        <div className="section-wrap">
          <div className="article-wrap">
            <Link href="/blog" className="article-back">
              ← Volver al blog
            </Link>

            <div className="article-meta">
              <Link
                href={`/blog/tema/${post.meta.category}`}
                className="article-cat-pill"
              >
                {catLabel}
              </Link>
              <span className="article-date">{formatDate(post.meta.date)}</span>
              <span className="article-dot" aria-hidden="true">·</span>
              <span className="article-reading-time">{minutes} min de lectura</span>
            </div>

            <h1 className="article-title">{post.meta.title}</h1>

            {post.meta.description && (
              <p className="article-lede">{post.meta.description}</p>
            )}

            <hr className="article-divider" />

            <article className="article-body">
              <div dangerouslySetInnerHTML={{ __html: htmlTop }} />
              {htmlBottom && (
                <>
                  <aside className="article-inline">
                    <span className="article-inline-label">Lee también</span>
                    <ul>
                      {inlineRelated.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                        </li>
                      ))}
                    </ul>
                    <Link href="/diagnostico" className="article-inline-cta">
                      ¿No sabes qué necesita tu negocio? Pide un diagnóstico gratis →
                    </Link>
                  </aside>
                  <div dangerouslySetInnerHTML={{ __html: htmlBottom }} />
                </>
              )}
            </article>

            <div className="article-cta">
              <p className="article-cta-text">¿Tu negocio necesita esto?</p>
              <Link href="/diagnostico" className="btn btn-primary magnetic">
                Comenzamos con una conversación <span className="arrow">→</span>
              </Link>
            </div>
          </div>

          {/* ── RELATED POSTS ─────────────────── */}
          {related.length > 0 && (
            <section className="article-related">
              <div className="article-related-header">
                <span className="eyebrow">Sigue leyendo</span>
                <h2 className="article-related-title">
                  Artículos <span className="accent">relacionados</span>
                </h2>
              </div>

              <div className="blog-recent-grid">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="blog-recent-card"
                  >
                    <span className="blog-recent-cat">
                      {CATEGORIES[p.category] ?? p.category}
                    </span>
                    <h3 className="blog-recent-title">{p.title}</h3>
                    <p className="blog-recent-desc">{p.description}</p>
                    <span className="blog-recent-date">{formatDate(p.date)}</span>
                  </Link>
                ))}
              </div>

              <div className="article-related-foot">
                <Link href="/blog" className="btn btn-outline magnetic">
                  Ver todos los artículos
                </Link>
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
