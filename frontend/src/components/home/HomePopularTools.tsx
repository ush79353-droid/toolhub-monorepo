import * as React from 'react';
import { Heart } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { CatalogToolCard } from '@/components/catalog/CatalogToolCard';

export interface HomePopularTool {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  iconUrl: string;
  categoryName: string;
  categorySlug: string;
}

export function HomePopularTools({ tools }: { tools: HomePopularTool[] }) {
  return (
    <section className="border-t border-border bg-[#F4F8FA] py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-primary/15 bg-white text-primary shadow-sm">
            <Heart className="h-5 w-5 fill-primary/15" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
            Most Popular Tools
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Frequently opened calculators from the catalog — ready in the browser, with formulas on
            the same page.
          </p>
        </div>

        {tools.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            No tools are marked popular yet.
          </p>
        ) : (
          <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tools.map((tool) => (
              <li key={tool.id} className="min-h-0">
                <CatalogToolCard
                  name={tool.name}
                  slug={tool.slug}
                  shortDescription={tool.shortDescription}
                  label={tool.categoryName}
                  iconUrl={tool.iconUrl || undefined}
                />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
