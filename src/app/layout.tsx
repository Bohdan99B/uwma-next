import type { Metadata } from 'next';

import { EcoBackground } from '@/components/layout/eco-background';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { MotionRuntime } from '@/components/motion/motion-runtime';
import { siteConfig } from '@/config/site';

import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'UWMA — Українська асоціація управління відходами',
    template: '%s | UWMA',
  },
  description: siteConfig.description,
  icons: {
    icon: '/icons/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'uk_UA',
    siteName: siteConfig.name,
    title: 'UWMA — Українська асоціація управління відходами',
    description: siteConfig.description,
    url: siteConfig.url,
    images: [
      {
        url: '/images/home/eco-infinity.webp',
        width: 1280,
        height: 960,
        alt: 'UWMA — циркулярна економіка та сучасне управління відходами',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UWMA — Українська асоціація управління відходами',
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.fullName,
    alternateName: siteConfig.englishName,
    url: siteConfig.url,
    email: siteConfig.email,
    logo: `${siteConfig.url}/logos/uwma-logo.svg`,
    description: siteConfig.description,
  };

  return (
    <html lang="uk" data-scroll-behavior="smooth">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <EcoBackground />
        <SiteHeader />
        <MotionRuntime />
        <main id="main-content" data-page-shell className="min-h-[50vh]">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
