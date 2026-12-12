import * as React from 'react';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/shared/Breadcrumbs';

export function CatalogPageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  meta,
  iconUrl,
  children,
}: {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: React.ReactNode;
  iconUrl?: string;
  children?: React.ReactNode;
}) {
  return (
    // Clip hero blobs on the decorative layer only — section overflow would cut dropdowns
    <section className="relative z-20 border-b border-border/70">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(165deg,#d8f0ed_0%,#eaf7f5_38%,#f4f8fa_72%,#ffffff_100%)]" />
        <svg
          className="absolute -left-[12%] top-[-18%] h-[72%] w-[70%] text-primary/[0.07]"
          viewBox="0 0 800 600"
          fill="none"
        >
          <path
            d="M80 320C40 210 120 80 260 70C420 58 480 180 620 160C760 140 790 40 760 0H0V600C180 520 130 450 80 320Z"
            fill="currentColor"
          />
        </svg>
        <svg
          className="absolute -right-[18%] bottom-[-22%] h-[78%] w-[68%] text-primary/[0.09]"
          viewBox="0 0 800 600"
          fill="none"
        >
          <path
            d="M720 280C760 390 680 520 540 530C380 542 320 420 180 440C40 460 10 560 40 600H800V0C620 80 670 150 720 280Z"
            fill="currentColor"
          />
        </svg>
        <div className="absolute left-[8%] top-[18%] h-56 w-56 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.95),rgba(13,148,136,0.16))] blur-[1px]" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white/80" />
      </div>

      <Container className="relative z-10 py-10 sm:py-14 lg:py-16">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center text-center">
          {eyebrow ? (
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-3 py-1 text-xs font-semibold tracking-wide text-primary shadow-sm backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : null}
          {iconUrl ? (
            <span className="mt-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/10 bg-white shadow-sm">
              <img src={iconUrl} alt={`${title} icon`} className="h-8 w-8 object-contain" />
            </span>
          ) : null}
          <h1 className="mt-5 font-display text-[2.15rem] font-semibold leading-[1.12] tracking-tight text-accent sm:text-5xl sm:leading-[1.1]">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          ) : null}
          {meta ? <div className="mt-4">{meta}</div> : null}
          {children ? <div className="mt-8 w-full max-w-3xl text-left">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
