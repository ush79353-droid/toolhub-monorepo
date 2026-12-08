'use client';

import Link from 'next/link';
import { PLASTIC_FOOTPRINT_HREF } from './types';

interface Covid19WasteFormProps {
  plasticHref?: string;
}

/**
 * Screenshot-first unavailable notice (ADR-023): no PPE waste inputs or invented factors.
 * Plastic Footprint slug verified in Mongo: `plastic-footprint-calculator`.
 */
export function Covid19WasteForm({
  plasticHref = PLASTIC_FOOTPRINT_HREF,
}: Covid19WasteFormProps) {
  return (
    <div
      className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 text-sm leading-relaxed text-accent sm:px-5 sm:py-5 sm:text-[15px]"
      role="status"
      aria-live="polite"
      aria-label="COVID-19 waste calculator unavailable notice"
    >
      <p className="font-semibold text-accent">
        Sorry, but this calculator is unavailable at this time.
      </p>
      <p className="mt-3">
        Alternatively, you might be interested in our{' '}
        <Link
          href={plasticHref}
          className="font-medium text-primary underline underline-offset-2 hover:text-primary/80"
        >
          Plastic Footprint Calculator
        </Link>
        .
      </p>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        Omni retired the live COVID-19 waste estimator. This page keeps the
        unavailable notice only and does not invent mask, glove, or sanitizer
        emission factors.
      </p>
    </div>
  );
}
