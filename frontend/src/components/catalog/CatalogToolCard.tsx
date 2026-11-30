import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface CatalogToolCardProps {
  name: string;
  slug: string;
  shortDescription?: string;
  label?: string;
  iconUrl?: string;
}

export function CatalogToolCard({
  name,
  slug,
  shortDescription,
  label,
  iconUrl,
}: CatalogToolCardProps) {
  return (
    <Link
      href={`/tools/${slug}`}
      className="group flex h-full flex-col rounded-2xl border border-border bg-white p-5 shadow-[0_1px_2px_rgba(16,47,56,0.04)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_14px_32px_-20px_rgba(8,126,139,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-muted">
          {iconUrl ? (
            <img src={iconUrl} alt="" className="h-6 w-6 object-contain" />
          ) : (
            <span
              className="flex h-6 w-6 items-center justify-center rounded-md bg-secondary text-[10px] font-bold text-primary"
              aria-hidden="true"
            >
              Ω
            </span>
          )}
        </span>
        <ArrowRight
          className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </span>
      <span className="mt-4 line-clamp-2 text-base font-semibold leading-snug text-accent">{name}</span>
      {shortDescription ? (
        <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {shortDescription}
        </span>
      ) : null}
      {label ? (
        <span className="mt-auto pt-4 text-xs font-medium text-muted-foreground">{label}</span>
      ) : (
        <span className="mt-auto pt-4" />
      )}
    </Link>
  );
}
