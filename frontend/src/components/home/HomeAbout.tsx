import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { HomeAboutIllustration } from './HomeAboutIllustration';

export function HomeAbout() {
  return (
    <section className="overflow-x-clip border-t border-border bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.12fr)] lg:gap-12 xl:gap-16">
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-wide text-primary">About Us</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-accent sm:text-4xl lg:text-[2.65rem]">
              A clear answer, with the formula and a worked example on the same page.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Omega Calculators is a free collection of online calculators and converters. We built
              it for people who want a clear answer without hunting through ads, sign-ups, or
              confusing pages.
            </p>
            <Link
              href="/about"
              className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-[background-color,box-shadow,transform] duration-200 hover:bg-primary-hover hover:shadow-[0_10px_24px_-12px_rgba(8,126,139,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            >
              Read More About Us
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
          <div>
            <HomeAboutIllustration />
          </div>
        </div>
      </Container>
    </section>
  );
}
