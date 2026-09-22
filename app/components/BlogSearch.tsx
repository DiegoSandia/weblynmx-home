'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { PostMeta } from '../lib/blog-shared';
import { CATEGORIES, formatDate } from '../lib/blog-shared';

interface Props {
  allPosts: PostMeta[];
}

export default function BlogSearch({ allPosts }: Props) {
  const [q, setQ] = useState('');

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return allPosts
      .filter((p) => {
        const hay = `${p.title} ${p.description} ${CATEGORIES[p.category] ?? p.category}`.toLowerCase();
        return hay.includes(query);
      })
      .slice(0, 12);
  }, [q, allPosts]);

  const isOpen = q.trim().length > 0;

  return (
    <div className="blog-search">
      <div className="blog-search-inputwrap">
        <svg
          className="blog-search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="search"
          className="blog-search-input"
          placeholder="Busca por título, tema o categoría…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Buscar artículos"
          autoComplete="off"
        />
        {q && (
          <button
            type="button"
            className="blog-search-clear"
            onClick={() => setQ('')}
            aria-label="Limpiar búsqueda"
          >
            ×
          </button>
        )}
      </div>

      {isOpen && (
        <div className="blog-search-results" role="listbox">
          {results.length === 0 ? (
            <div className="blog-search-empty">
              <p>No encontramos artículos con "{q}"</p>
              <p className="blog-search-empty-hint">
                Prueba términos como <em>precio</em>, <em>dentistas</em> o <em>WordPress</em>.
              </p>
            </div>
          ) : (
            <>
              <p className="blog-search-count">
                {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
              </p>
              <ul className="blog-search-list">
                {results.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="blog-search-item">
                      <span className="blog-search-item-cat">
                        {CATEGORIES[p.category] ?? p.category}
                      </span>
                      <span className="blog-search-item-title">{p.title}</span>
                      <span className="blog-search-item-date">{formatDate(p.date)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
