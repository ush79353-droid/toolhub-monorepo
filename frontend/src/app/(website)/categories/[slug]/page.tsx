import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, SearchX } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { CatalogCategoryCard } from '@/components/catalog/CatalogCategoryCard';
import { CatalogPageHero } from '@/components/catalog/CatalogPageHero';
import { CatalogToolCard } from '@/components/catalog/CatalogToolCard';
import {
  getPublicCategories,
  getPublicCategoryDetail,
  type PublicCategoryTool,
  type PublicPillarGroup,
} from '@/server/catalog/categories';
import { pageSocialMetadata } from '@/lib/seo/page-social';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getPublicCategoryDetail(slug);
  if (!category) {
    const title = 'Category Not Found';
    const description = 'This category is not on Omega Calculators.';
    return {
      title,
      description,
      robots: { index: false, follow: false },
      ...pageSocialMetadata({ title, description, path: `/categories/${slug}` }),
    };
  }
  const title = `${category.name} | Free Online Tools`;
  const description = category.description || `Tools in ${category.name}.`;
  return {
    title,
    description,
    ...pageSocialMetadata({
      title,
      description,
      path: `/categories/${category.slug}`,
    }),
  };
}

function ToolCards({ tools, label }: { tools: PublicCategoryTool[]; label?: string }) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {tools.map((tool) => (
        <li key={tool.id} className="min-h-0">
          <CatalogToolCard
            name={tool.name}
            slug={tool.slug}
            shortDescription={tool.shortDescription}
            label={label}
          />
        </li>
      ))}
    </ul>
  );
}

function PillarSection({ pillar }: { pillar: PublicPillarGroup }) {
  const count =
    pillar.tools.length + pillar.subPillars.reduce((sum, subPillar) => sum + subPillar.tools.length, 0);

  return (
    <section id={pillar.slug} className="scroll-mt-28">
      <div className="mb-5 flex flex-col gap-2 border-b border-border/70 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold tracking-wide text-primary">Pillar</p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-accent sm:text-3xl">
            {pillar.name}
          </h2>
          {pillar.description ? (
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {pillar.description}
            </p>
          ) : null}
        </div>
        <span className="shrink-0 rounded-full border border-border bg-white px-3 py-1 text-sm tabular-nums text-muted-foreground shadow-sm">
          {count} {count === 1 ? 'calculator' : 'calculators'}
        </span>
      </div>

      {pillar.tools.length > 0 ? <ToolCards tools={pillar.tools} label={pillar.name} /> : null}

      {pillar.subPillars.map((subPillar) => (
        <div
          key={subPillar.id}
          id={subPillar.slug}
          className={`scroll-mt-28 ${pillar.tools.length > 0 ? 'mt-10' : 'mt-6 first:mt-0'}`}
        >
          <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-accent">
              {subPillar.name}
            </h3>
            <span className="text-xs tabular-nums text-muted-foreground">
              {subPillar.tools.length.toLocaleString()}{' '}
              {subPillar.tools.length === 1 ? 'calculator' : 'calculators'}
            </span>
          </div>
          {subPillar.description ? (
            <p className="mb-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {subPillar.description}
            </p>
          ) : null}
          <ToolCards tools={subPillar.tools} label={subPillar.name} />
        </div>
      ))}
    </section>
  );
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [category, categories] = await Promise.all([
    getPublicCategoryDetail(slug),
    getPublicCategories(),
  ]);
  if (!category) notFound();

  const others = categories.filter((item) => item.slug !== category.slug);

  return (
    <div className="catalog-page">
      <CatalogPageHero
        breadcrumbs={[
          { label: 'All Categories', href: '/categories' },
          { label: category.name },
        ]}
        title={category.name}
        description={category.description || undefined}
        iconUrl={category.iconUrl || undefined}
      />

      <section className="bg-white py-10 sm:py-14 lg:py-16">
        <Container>
          {category.toolCount === 0 ? (
            <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-16 text-center sm:py-24">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/15 bg-muted text-primary">
                <SearchX className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
                No tools found
              </h2>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-muted-foreground">
                {category.name} does not have any active tools yet.
              </p>
              <Link
                href="/categories"
                className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              >
                All categories
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="space-y-14 sm:space-y-16">
              {category.pillars.map((pillar) => (
                <PillarSection key={pillar.id} pillar={pillar} />
              ))}
              {category.ungrouped.length > 0 ? (
                <section id="other-tools" className="scroll-mt-28">
                  <div className="mb-5 flex flex-col gap-2 border-b border-border/70 pb-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold tracking-wide text-primary">Ungrouped</p>
                      <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-accent sm:text-3xl">
                        Other tools
                      </h2>
                    </div>
                    <span className="shrink-0 rounded-full border border-border bg-[#F4F8FA] px-3 py-1 text-sm tabular-nums text-muted-foreground">
                      {category.ungrouped.length.toLocaleString()}{' '}
                      {category.ungrouped.length === 1 ? 'calculator' : 'calculators'}
                    </span>
                  </div>
                  <ToolCards tools={category.ungrouped} label={category.name} />
                </section>
              ) : null}
            </div>
          )}
        </Container>
      </section>

      {others.length > 0 ? (
        <section className="border-t border-border bg-[#F4F8FA] py-12 sm:py-16">
          <Container>
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold tracking-wide text-primary">Browse more</p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-accent sm:text-3xl">
                  Other categories
                </h2>
              </div>
              <Link
                href="/categories"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
              >
                All categories
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {others.map((item) => (
                <li key={item.id}>
                  <CatalogCategoryCard
                    name={item.name}
                    slug={item.slug}
                    toolCount={item.toolCount}
                    iconUrl={item.iconUrl || undefined}
                  />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
    </div>
  );
}
