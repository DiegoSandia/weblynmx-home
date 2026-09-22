// Módulo browser-safe: solo tipos + helpers que NO usan fs/path.
// Se puede importar tanto en client components como en server components.

export interface PostMeta {
  title: string;
  description: string;
  date: string;
  slug: string;
  ogDescription: string;
  category: string;
}

export const CATEGORIES: Record<string, string> = {
  precios: 'Precios y presupuesto',
  'por-industria': 'Por industria',
  comparativas: 'Comparativas',
  problemas: 'Problemas frecuentes',
  guias: 'Guías y conceptos',
  general: 'General',
};

export const CATEGORY_ORDER = [
  'precios',
  'por-industria',
  'comparativas',
  'problemas',
  'guias',
  'general',
];

export function formatDate(dateStr: string): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' });
}
