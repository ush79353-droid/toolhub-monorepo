'use client';

import Link from 'next/link';
import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  RELATED_SIR_LABEL,
} from './types';

export function ReopeningCoronavirusForm() {
  return (
    <div
      className="rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-4 text-sm leading-relaxed text-accent sm:px-5 sm:py-5 sm:text-[15px]"
      role="note"
      aria-label="Archival reopening calculator status"
    >
      <p className="font-medium">Historical status</p>
      <p className="mt-3">{ARCHIVE_NOTICE}</p>
      <p className="mt-3">
        Alternatively, you might find the{' '}
        <Link
          href={RELATED_SIR_HREF}
          className="font-medium text-primary underline-offset-2 hover:underline"
        >
          {RELATED_SIR_LABEL}
        </Link>{' '}
        of interest instead.
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        No inputs, projection outputs, or reopening recommendations are offered
        on this archival page.
      </p>
    </div>
  );
}
