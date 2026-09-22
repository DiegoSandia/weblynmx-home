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
  return {
    title: `${post.meta.title} | WeblynMX`,
    description: post.meta.ogDescription || post.meta.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const html = await marked(post.content);
  const minutes = readingTimeMinutes(post.content);
  const related = getRelatedPosts(slug, post.meta.category, 3);
  const catLabel = CATEGORIES[post.meta.category] ?? post.meta.category;

  return (
    <>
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

            <article
              className="article-body"
              dangerouslySetInnerHTML={{ __html: html }}
            />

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
