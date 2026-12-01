import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CatalogCategoryCard } from '@/components/catalog/CatalogCategoryCard';
import type { PublicCategory } from '@/server/catalog/categories';

export function HomeCategories({
  categories,
  toolTotal,
}: {
  categories: PublicCategory[];
  toolTotal: number;
}) {
  if (categories.length === 0) {
    return <p className="text-sm text-muted-foreground">Categories are not available right now.</p>;
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {categories.map((category) => (
        <li key={category.id}>
          <CatalogCategoryCard
            name={category.name}
            slug={category.slug}
            toolCount={category.toolCount}
            iconUrl={category.iconUrl || undefined}
          />
        </li>
      ))}

      <li className="sm:col-span-2 lg:col-span-4">
        <Link
          href="/tools"
          className="group relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-primary/20 bg-[linear-gradient(135deg,#ffffff_0%,#eaf7f6_55%,#d9f0ef_100%)] p-6 shadow-[0_1px_2px_rgba(16,47,56,0.04)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-[0_16px_36px_-22px_rgba(8,126,139,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 sm:flex-row sm:items-center sm:p-7"
        >
          <span
            className="pointer-events-none absolute -right-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-primary/10"
            aria-hidden="true"
          />
          <span className="relative min-w-0">
            <span className="block text-lg font-semibold text-accent">Browse all tools</span>
            <span className="mt-1.5 block max-w-xl text-sm leading-relaxed text-muted-foreground">
              {toolTotal > 0
                ? `${toolTotal.toLocaleString()} calculators in one directory. Search by name, or open the full list.`
                : 'Search by name, or open the full list of calculators.'}
            </span>
          </span>
          <span className="relative inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 group-hover:bg-primary-hover sm:self-center">
            Open the Directory
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </Link>
      </li>
    </ul>
  );
}
