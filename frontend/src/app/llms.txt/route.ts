import { siteConfig } from '@/config/site';
import { buildLlmsTxt } from '@/lib/seo/llms-txt';
import { getPublicCategories } from '@/server/catalog/categories';
import { getPublicSiteOrigin } from '@/server/seo/public-site';

export const revalidate = 3600;

export async function GET(): Promise<Response> {
  const origin = getPublicSiteOrigin().replace(/\/+$/, '');
  const categories = await getPublicCategories();
  const body = buildLlmsTxt({
    origin,
    siteName: siteConfig.name,
    summary: siteConfig.description,
    categories: categories.map((category) => ({
      name: category.name,
      slug: category.slug,
      description: category.description,
      toolCount: category.toolCount,
    })),
  });

  return new Response(body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
