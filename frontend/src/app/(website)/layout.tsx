import * as React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { NavigationProgress } from '@/components/layout/NavigationProgress';
import { ScrollToTopButton } from '@/components/layout/ScrollToTopButton';
import { siteConfig } from '@/config/site';

function organizationJsonLd(): string {
  const sameAs = siteConfig.social.map((item) => item.href).filter(Boolean);
  const graph = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url.replace(/\/+$/, '')}${siteConfig.defaultOgImage}`,
    email: siteConfig.operator.email || undefined,
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.operator.city || undefined,
      addressCountry: siteConfig.operator.country || undefined,
    },
    sameAs: sameAs.length > 0 ? sameAs : undefined,
  };
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}

export default function WebsiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-background font-sans text-foreground antialiased selection:bg-secondary selection:text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: organizationJsonLd() }}
      />
      <React.Suspense fallback={null}>
        <NavigationProgress />
      </React.Suspense>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
