import type { MetadataRoute } from 'next';
import { getPublicSiteOrigin } from '@/server/seo/public-site';
import { isSiteIndexingEnabled } from '@/server/seo/site-indexing';

export default function robots(): MetadataRoute.Robots {
  const origin = getPublicSiteOrigin().replace(/\/+$/, '');

  // One User-agent: * group only. Do not add a second * block.
  // Do not emit Host — Yandex deprecated it and Google ignores it.
  // Cloudflare managed robots.txt must be merged into this file or turned off,
  // otherwise Cloudflare prepends another User-agent: * and some crawlers
  // stop at that first block.
  //
  // /admin, /api, /embed, and /tools-audit are HTML or route handlers.
  // Calculator JS/CSS ship from /_next/static/, which stays allowed.
  if (!isSiteIndexingEnabled()) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/embed/', '/tools-audit'],
      },
    ],
    sitemap: origin ? `${origin}/sitemap.xml` : undefined,
  };
}
