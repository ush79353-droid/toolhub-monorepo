import * as React from 'react';
import Link from 'next/link';

export interface CatalogCategoryCardProps {
  name: string;
  slug: string;
  toolCount: number;
  iconUrl?: string;
  layout?: 'tile' | 'compact';
}

export function CatalogCategoryCard({
  name,
  slug,
  toolCount,
  iconUrl,
  layout = 'tile',
}: CatalogCategoryCardProps) {
  if (layout === 'compact') {
    return (
      <Link
        href={`/categories/${slug}`}
        className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-border bg-white px-3 py-7 text-center shadow-[0_1px_2px_rgba(16,47,56,0.04)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_14px_32px_-20px_rgba(8,126,139,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-primary/10 bg-muted">
          {iconUrl ? (
            <img src={iconUrl} alt={`${name} icon`} className="h-7 w-7 object-contain" />
          ) : (
            <span className="h-7 w-7 rounded-md bg-secondary" aria-hidden="true" />
          )}
        </span>
        <span className="mt-4 line-clamp-2 text-sm font-semibold text-accent">{name}</span>
        <span className="mt-1 text-xs tabular-nums text-muted-foreground">
          {toolCount.toLocaleString()} {toolCount === 1 ? 'calculator' : 'calculators'}
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={`/categories/${slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white p-5 shadow-[0_1px_2px_rgba(16,47,56,0.04)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_14px_32px_-20px_rgba(8,126,139,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 [contain:paint]"
    >
      <span
        className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-secondary/70 transition-transform duration-200 group-hover:scale-110"
        aria-hidden="true"
      />
      <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl border border-primary/10 bg-muted">
        {iconUrl ? (
          <img src={iconUrl} alt={`${name} icon`} className="h-7 w-7 object-contain" />
        ) : (
          <span className="h-7 w-7 rounded-md bg-secondary" aria-hidden="true" />
        )}
      </span>
      <span className="relative mt-5 text-base font-semibold text-accent">{name}</span>
      <span className="relative mt-1.5 text-sm tabular-nums text-muted-foreground">
        {toolCount.toLocaleString()} {toolCount === 1 ? 'calculator' : 'calculators'}
      </span>
    </Link>
  );
}
