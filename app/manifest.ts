import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'WeblynMX — Sitios web premium y marca digital',
    short_name: 'WeblynMX',
    description:
      'Sitios web, identidad visual y sistemas de contacto para negocios en México. Diagnóstico gratuito en menos de 24 h.',
    start_url: '/?ref=app',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    // Negro puro para que el icono no muestre un recuadro más claro detrás
    // en la pantalla de arranque.
    background_color: '#000000',
    theme_color: '#0B0B0B',
    lang: 'es-MX',
    dir: 'ltr',
    categories: ['business', 'productivity', 'design'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      {
        name: 'Obtener diagnóstico gratis',
        short_name: 'Diagnóstico',
        url: '/diagnostico?ref=app',
        icons: [{ src: '/icons/shortcut-96.png', sizes: '96x96', type: 'image/png' }],
      },
      {
        name: 'Ver soluciones y precios',
        short_name: 'Soluciones',
        url: '/paquetes?ref=app',
        icons: [{ src: '/icons/shortcut-96.png', sizes: '96x96', type: 'image/png' }],
      },
      {
        name: 'Blog',
        short_name: 'Blog',
        url: '/blog?ref=app',
        icons: [{ src: '/icons/shortcut-96.png', sizes: '96x96', type: 'image/png' }],
      },
    ],
  };
}
