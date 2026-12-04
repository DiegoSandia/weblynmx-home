import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import type { PostMeta } from './blog-shared';

// Re-export los helpers/tipos browser-safe para no romper imports existentes
export type { PostMeta } from './blog-shared';
export {
  CATEGORIES,
  CATEGORY_ORDER,
  formatDate,
} from './blog-shared';

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

// GPT sometimes wraps output in ```mdx ... ``` — strip it
function clean(raw: string): string {
  return raw.replace(/^```(?:mdx)?\r?\n/, '').replace(/\r?\n```\s*$/, '').trim();
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const { data } = matter(clean(fs.readFileSync(path.join(BLOG_DIR, file), 'utf8')));
      const slug = file.replace('.mdx', '');
      return {
        title: data.title ?? slug,
        description: data.description ?? '',
        date: data.date ?? '',
        slug,
        ogDescription: data.ogDescription ?? '',
        category: data.category ?? 'general',
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostsByCategory(): Record<string, PostMeta[]> {
  const posts = getAllPosts();
  const grouped: Record<string, PostMeta[]> = {};
  for (const post of posts) {
    const cat = post.category ?? 'general';
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(post);
  }
  return grouped;
}

export function getPostBySlug(slug: string): { meta: PostMeta; content: string } | null {
  const file = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(clean(fs.readFileSync(file, 'utf8')));
  return {
    meta: {
      title: data.title ?? slug,
      description: data.description ?? '',
      date: data.date ?? '',
      slug: data.slug ?? slug,
      ogDescription: data.ogDescription ?? '',
      category: data.category ?? 'general',
    },
    content,
  };
}

// Slugs curados manualmente para "Empieza por aquí" — los que más convierten
const FEATURED_SLUGS = [
  'cuanto-cuesta-una-pagina-web-en-mexico-2025',
  'wix-vs-pagina-web-profesional',
  'nextjs-vs-wordpress-para-negocios',
  'por-que-mi-pagina-web-no-convierte',
  'como-elegir-agencia-de-diseno-web-en-mexico',
  'diferencia-entre-pagina-web-barata-y-profesional',
];

export function getFeaturedPosts(): PostMeta[] {
  const all = getAllPosts();
  const featured: PostMeta[] = [];
  for (const slug of FEATURED_SLUGS) {
    const p = all.find((x) => x.slug === slug);
    if (p) featured.push(p);
  }
  if (featured.length < 6) {
    for (const p of all) {
      if (featured.length >= 6) break;
      if (!featured.find((f) => f.slug === p.slug)) featured.push(p);
    }
  }
  return featured.slice(0, 6);
}

export function getRecentPosts(limit = 9): PostMeta[] {
  return getAllPosts().slice(0, limit);
}

export function getRelatedPosts(currentSlug: string, category: string, limit = 3): PostMeta[] {
  const all = getAllPosts();
  const same = all.filter((p) => p.category === category);
  const idx = same.findIndex((p) => p.slug === currentSlug);
  // Rotar desde el artículo actual reparte los enlaces internos en toda la categoría
  // en lugar de apuntar siempre a los más recientes.
  const sameCategory = idx >= 0
    ? [...same.slice(idx + 1), ...same.slice(0, idx)]
    : same.filter((p) => p.slug !== currentSlug);
  const others = all.filter((p) => p.category !== category && p.slug !== currentSlug);
  return [...sameCategory, ...others].slice(0, limit);
}

export function getPostsInCategory(category: string): PostMeta[] {
  return getAllPosts().filter((p) => p.category === category);
}

export function readingTimeMinutes(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 220));
}
