import * as React from 'react';
import { CheckCircle2, Gauge, MonitorSmartphone, Search, Zap } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { HeaderSearch } from '@/components/layout/HeaderSearch';

export function HomeHero({
  toolTotal,
  categoryCount,
}: {
  toolTotal: number;
  categoryCount: number;
}) {
  const countLabel =
    toolTotal > 0
      ? `${toolTotal.toLocaleString()} tools across ${categoryCount} categories. Search for the one you need.`
      : 'Search the directory, or start from a category.';

  const highlights = [
    { icon: Zap, label: 'Fast calculations' },
    ...(toolTotal > 0
      ? [{ icon: Gauge, label: `${toolTotal.toLocaleString()} calculators` }]
      : [{ icon: Search, label: 'Searchable directory' }]),
    { icon: CheckCircle2, label: 'Free to use' },
    { icon: MonitorSmartphone, label: 'Works on all devices' },
  ] as const;

  return (
    <section className="home-hero relative overflow-hidden border-b border-border/70">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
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
        <div className="absolute bottom-[10%] right-[12%] h-44 w-44 rounded-full bg-[radial-gradient(circle_at_40%_35%,rgba(255,255,255,0.9),rgba(8,126,139,0.14))]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white/80" />
      </div>

      <Container className="relative z-10 flex flex-col items-center py-16 text-center sm:py-20 lg:py-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/70 px-3 py-1 text-xs font-semibold tracking-wide text-primary shadow-sm backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          Omega Calculators
        </p>

        <h1 className="mt-5 max-w-4xl font-display text-[2.15rem] font-semibold leading-[1.12] tracking-tight text-accent sm:text-5xl sm:leading-[1.1] lg:text-[3.35rem]">
          Calculators, grouped the way the work is{' '}
          <span className="relative inline-block">
            <span className="relative z-10">actually done.</span>
            <span
              className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded-sm bg-secondary/90 sm:bottom-1.5 sm:h-3.5"
              aria-hidden="true"
            />
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {countLabel}
        </p>

        <div className="mt-8 w-full max-w-3xl text-left">
          <HeaderSearch size="large" inputId="home-tool-search" />
        </div>

        <ul className="mt-8 flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-1 gap-y-3 sm:gap-x-0">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={item.label} className="flex items-center">
                {index > 0 ? (
                  <span
                    className="mx-3 hidden h-4 w-px bg-border sm:block"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/65 px-3 py-1.5 text-sm text-muted-foreground shadow-sm backdrop-blur-sm">
                  <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  {item.label}
                </span>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
          Each calculator stays in the browser. No account, and nothing is uploaded to run a
          calculation.
        </p>
      </Container>
    </section>
  );
}
