import * as React from 'react';
import { Container } from '@/components/layout/Container';
import { LastUsedTools } from '@/components/home/LastUsedTools';
import { HomeHero } from '@/components/home/HomeHero';
import { HomeCategories } from '@/components/home/HomeCategories';
import { HomeAbout } from '@/components/home/HomeAbout';
import { HomePopularTools } from '@/components/home/HomePopularTools';
import { serverApi } from '@/server/api/client';
import { getPublicCategories } from '@/server/catalog/categories';

interface FeaturedTool {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  iconUrl: string;
  categoryName: string;
  categorySlug: string;
}

async function loadHome() {
  try {
    const [categories, featured] = await Promise.all([
      getPublicCategories(),
      serverApi.get<FeaturedTool[]>('/catalog/featured', { cache: 'no-store' }),
    ]);
    return {
      categories,
      featured: featured.data ?? [],
    };
  } catch {
    return { categories: [], featured: [] as FeaturedTool[] };
  }
}

export default async function HomePage() {
  const { categories, featured } = await loadHome();
  const toolTotal = categories.reduce((sum, category) => sum + category.toolCount, 0);

  return (
    <div className="home-page">
      <HomeHero toolTotal={toolTotal} categoryCount={categories.length} />

      <section className="bg-white py-10 sm:py-14 lg:py-16">
        <Container>
          <LastUsedTools />
          <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold tracking-wide text-primary">Categories</p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-accent sm:text-3xl">
                Start from how the work is grouped
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Four main directories — open a category, or browse the full calculator list.
            </p>
          </div>
          <HomeCategories categories={categories} toolTotal={toolTotal} />
        </Container>
      </section>

      <HomeAbout />
      <HomePopularTools tools={featured} />
    </div>
  );
}
