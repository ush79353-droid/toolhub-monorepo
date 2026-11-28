'use client';

import Link from 'next/link';
import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  RELATED_SIR_LABEL,
} from './types';

export function SocialDistancingCoronavirusForm() {
  return (
    <div
      className="rounded-xl border border-violet-200 bg-violet-50/70 px-4 py-4 text-sm leading-relaxed text-accent sm:px-5 sm:py-5 sm:text-[15px]"
      role="note"
      aria-label="Archival social distancing calculator status"
    >
      <p className="font-medium">Historical status</p>
      <p className="mt-3">{ARCHIVE_NOTICE}</p>
      <p className="mt-3">
        However, you might be interested in another one of our calculators, the{' '}
        <Link
          href={RELATED_SIR_HREF}
          className="font-medium text-primary underline-offset-2 hover:underline"
        >
          {RELATED_SIR_LABEL}
        </Link>
        .
      </p>
      <p className="mt-3 text-xs text-muted-foreground">
        No editable distancing controls, numeric model, or live risk output
        appear on this archival page.
      </p>
    </div>
  );
}
