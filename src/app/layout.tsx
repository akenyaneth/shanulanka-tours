import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const siteUrl = 'https://shanulankatours.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Shanulanka Tours | Wilpattu Safari & Sri Lanka Round Tours',
    template: '%s | Shanulanka Tours',
  },
  description:
    'Shanulanka Tours — Wilpattu National Park safari specialists based in Anuradhapura. Expert-guided leopard safaris, round island tours, cultural heritage & day trips. 500+ happy guests. Book now.',
  keywords: [
    'Wilpattu safari', 'Sri Lanka safari', 'Wilpattu leopard tour',
    'Sri Lanka round tour', 'Anuradhapura tours', 'Minneriya elephant safari',
    'Trincomalee tour', 'Sigiriya day tour', 'Sri Lanka wildlife tour',
    'Shanulanka Tours', 'Shanu Lanka Tours', 'private Sri Lanka tour',
  ],
  authors: [{ name: 'Shanulanka Tours', url: siteUrl }],
  creator: 'Shanulanka Tours',
  publisher: 'Shanulanka Tours',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Shanulanka Tours',
    title: 'Shanulanka Tours | Wilpattu Safari & Sri Lanka Round Tours',
    description:
      'Expert-guided Wilpattu leopard safaris, Minneriya elephant gatherings, cultural round tours & day trips across Sri Lanka. 10+ years · 500+ guests · 4.9★.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shanulanka Tours – Wild Sri Lanka',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shanulanka Tours | Wilpattu Safari & Sri Lanka Round Tours',
    description: 'Expert-guided safaris and round tours across Sri Lanka. Wilpattu leopards, Minneriya elephants, cultural heritage. 4.9★ rating.',
    images: ['/images/og-image.jpg'],
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'TouristInformationCenter',
      '@id': `${siteUrl}/#organization`,
      name: 'Shanulanka Tours',
      url: siteUrl,
      logo: `${siteUrl}/images/logo/logo.jpeg`,
      description: 'Sri Lanka wildlife safari and tour specialists based in Anuradhapura. Wilpattu leopard safaris, round island tours, and cultural heritage trips.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'No 63 Jayasiripura',
        addressLocality: 'Anuradhapura',
        addressCountry: 'LK',
      },
      telephone: '+94768026891',
      email: 'psirisena1@gmail.com',
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '08:00', closes: '19:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Sunday'], opens: '09:00', closes: '17:00' },
      ],
      sameAs: [
        'https://www.facebook.com/profile.php?id=100067463043106',
        'https://www.instagram.com/shanulankatours',
        'https://www.tiktok.com/@shanulankatours',
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '500',
        bestRating: '5',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Shanulanka Tours',
      publisher: { '@id': `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/images/logo/logo.jpeg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/images/logo/logo.jpeg" />
        <meta name="theme-color" content="#050f1a" />
        <meta name="geo.region" content="LK-7" />
        <meta name="geo.placename" content="Anuradhapura, Sri Lanka" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
