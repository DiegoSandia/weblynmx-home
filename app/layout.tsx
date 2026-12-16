import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import WhatsAppFloat from './components/WhatsAppFloat';
import ScrollProgress from './components/ScrollProgress';
import PixelEvents from './components/PixelEvents';
import Pwa from './components/Pwa';

const SITE_URL = 'https://www.weblynmx.com';
const OG_IMAGE = '/opengraph-image';
const SITE_NAME = 'WeblynMX';
const SITE_TITLE = 'WeblynMX · Sitios web premium y marca digital · CDMX';
const SITE_DESCRIPTION =
  'Diseñamos sitios web, identidad visual y sistemas de contacto que ayudan a convertir visitas en mensajes, citas o cotizaciones. Diagnóstico gratuito para negocios en México.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s · WeblynMX',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: 'black-translucent',
  },
  authors: [{ name: 'Diego Sánchez', url: SITE_URL }],
  keywords: [
    'agencia web CDMX',
    'diseño web premium',
    'sitios web México',
    'branding digital',
    'landing page',
    'identidad de marca',
    'Next.js México',
    'WeblynMX',
  ],
  category: 'Digital Agency',
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'WeblynMX — Sitios web premium y marca digital en CDMX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#0B0B0B',
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}#business`,
  name: 'WeblynMX',
  alternateName: 'WeblynMx',
  url: SITE_URL,
  logo: `${SITE_URL}/logo-512.png`,
  image: `${SITE_URL}${OG_IMAGE}`,
  description: SITE_DESCRIPTION,
  founder: {
    '@type': 'Person',
    name: 'Diego Sánchez',
    jobTitle: 'Fundador · Diseñador digital',
    alumniOf: 'Licenciatura en Marketing Digital',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ciudad de México',
    addressRegion: 'CDMX',
    addressCountry: 'MX',
  },
  areaServed: {
    '@type': 'Country',
    name: 'México',
  },
  priceRange: '$$-$$$',
  telephone: '+52 55 4142 6190',
  email: 'weblynmx@gmail.com',
  sameAs: [
    'https://www.instagram.com/weblynmx',
  ],
  serviceType: [
    'Diseño de sitios web',
    'Identidad de marca',
    'Estrategia digital',
    'Landing pages',
    'Branding',
  ],
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'MXN',
    lowPrice: '4500',
    highPrice: '28000',
    offerCount: '15',
  },
};

const META_PIXEL_ID = '1666136831247375';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Script
          id="ld-business"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
            n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
            document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        <ScrollProgress />
        <div id="cursor-ring"></div>
        <div id="cursor-dot"></div>
        <div className="grain" aria-hidden="true"></div>
        {children}
        <Pwa />
        <WhatsAppFloat />
        <PixelEvents />
        <Analytics />
      </body>
    </html>
  );
}
