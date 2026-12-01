'use client';

import * as React from 'react';
import { Search, SearchX, X } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { CatalogCategoryCard } from '@/components/catalog/CatalogCategoryCard';
import { CatalogPageHero } from '@/components/catalog/CatalogPageHero';
import type { PublicCategory } from '@/server/catalog/categories';

export function CategoriesClient({ categories }: { categories: PublicCategory[] }) {
  const [query, setQuery] = React.useState('');
  const trimmed = query.trim().toLowerCase();
  const visible = trimmed
    ? categories.filter(
        (category) =>
          category.name.toLowerCase().includes(trimmed) ||
          category.description.toLowerCase().includes(trimmed) ||
          category.slug.toLowerCase().includes(trimmed)
      )
    : categories;

  return (
    <div className="catalog-page">
      <CatalogPageHero
        breadcrumbs={[{ label: 'All Categories' }]}
        eyebrow="Directory"
        title="All categories"
        description="Search the groups, or open one to see its calculators."
        meta={
          categories.length > 0 ? (
            <p className="inline-flex items-center rounded-full border border-border bg-white/70 px-3 py-1.5 text-sm tabular-nums text-muted-foreground shadow-sm backdrop-blur-sm">
              {categories.length.toLocaleString()}{' '}
              {categories.length === 1 ? 'category' : 'categories'}
            </p>
          ) : null
        }
      >
        <label className="sr-only" htmlFor="category-search">
          Search categories
        </label>
        <div className="relative">
          <div className="flex flex-col gap-2 rounded-2xl border border-border bg-white p-1.5 shadow-[0_18px_40px_-24px_rgba(22,60,67,0.45)] transition-[border-color,box-shadow] duration-200 focus-within:border-primary focus-within:shadow-[0_18px_44px_-22px_rgba(8,126,139,0.4)] focus-within:ring-2 focus-within:ring-primary/20 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary"
                aria-hidden="true"
              />
              <input
                id="category-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search categories"
                className="h-12 w-full rounded-xl border-0 bg-transparent pl-12 pr-11 text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </CatalogPageHero>

      <section className="bg-white py-10 sm:py-14 lg:py-16">
        <Container>
          {categories.length === 0 ? (
            <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-16 text-center sm:py-24">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/15 bg-muted text-primary">
                <SearchX className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
                Categories unavailable
              </h2>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-muted-foreground">
                The category list could not be loaded. Refresh the page in a moment.
              </p>
            </div>
          ) : visible.length === 0 ? (
            <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-16 text-center sm:py-24">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/15 bg-muted text-primary">
                <SearchX className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
                No categories found
              </h2>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-muted-foreground">
                {`Nothing matches "${query.trim()}". Try another name.`}
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-primary-hover"
              >
                Clear search
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visible.map((category) => (
                <li key={category.id}>
                  <CatalogCategoryCard
                    name={category.name}
                    slug={category.slug}
                    toolCount={category.toolCount}
                    iconUrl={category.iconUrl || undefined}
                  />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </div>
  );
}
