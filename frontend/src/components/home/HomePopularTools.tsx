import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, Heart } from 'lucide-react';
import { Container } from '@/components/layout/Container';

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
          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tools.map((tool) => (
              <li key={tool.id} className="min-h-0">
                <Link
                  href={`/tools/${tool.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-white p-5 shadow-[0_1px_2px_rgba(16,47,56,0.04)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-[0_14px_32px_-20px_rgba(8,126,139,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/10 bg-muted">
                      {tool.iconUrl ? (
                        <img src={tool.iconUrl} alt="" className="h-6 w-6 object-contain" />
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
                  <span className="mt-4 line-clamp-2 text-base font-semibold leading-snug text-accent">
                    {tool.name}
                  </span>
                  {tool.shortDescription ? (
                    <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {tool.shortDescription}
                    </span>
                  ) : null}
                  {tool.categoryName ? (
                    <span className="mt-auto pt-4 text-xs font-medium text-muted-foreground">
                      {tool.categoryName}
                    </span>
                  ) : (
                    <span className="mt-auto pt-4" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
