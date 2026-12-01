'use client';

import { ARCHIVE_NOTICE } from './types';

export function BidensVaccinePlanForm() {
  return (
    <div
      className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 text-sm leading-relaxed text-accent sm:px-5 sm:py-5 sm:text-[15px]"
      role="note"
      aria-label="Archival vaccination-plan notice"
    >
      <p className="font-medium">Archived calculator</p>
      <p className="mt-3">{ARCHIVE_NOTICE}</p>
      <p className="mt-3 text-xs text-muted-foreground">
        Historical context only — no inputs, progress meters, or dose estimates.
      </p>
    </div>
  );
}
