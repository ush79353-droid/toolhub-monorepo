import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

/** Site path (and optional query). metadataBase turns it into an absolute og:url. */
export function normalizePagePath(path: string): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === '/') return '/';
  const withSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const queryIndex = withSlash.indexOf('?');
  if (queryIndex === -1) {
    const noTrail = withSlash.replace(/\/+$/, '');
    return noTrail || '/';
  }
  const pathname = withSlash.slice(0, queryIndex).replace(/\/+$/, '') || '/';
  const query = withSlash.slice(queryIndex);
  return `${pathname}${query}`;
}

/**
 * Page-owned Open Graph, Twitter, and canonical.
 * Root layout OG is the homepage card. A child that sets only title/description
 * still inherits that homepage og:url, og:title, and og:description.
 */
export function pageSocialMetadata(input: {
  title: string;
  description: string;
  path: string;
}): Pick<Metadata, 'alternates' | 'openGraph' | 'twitter'> {
  const path = normalizePagePath(input.path);
  const title = input.title.trim();
  const description = input.description.trim();
  return {
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      type: 'website',
      images: [{ url: siteConfig.defaultOgImage, alt: siteConfig.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [siteConfig.defaultOgImage],
    },
  };
}
