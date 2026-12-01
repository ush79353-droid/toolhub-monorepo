'use client';

import Link from 'next/link';
import {
  BMI_HREF,
  BMI_LABEL,
  SIR_HREF,
  SIR_LABEL,
  regionById,
  type VaccineQueueRegionId,
} from './regions';

export function VaccineQueueArchiveForm({
  regionId,
}: {
  regionId: VaccineQueueRegionId;
}) {
  const region = regionById(regionId);

  return (
    <div
      className="rounded-xl border border-violet-200 bg-violet-50/70 px-4 py-4 text-sm leading-relaxed text-accent sm:px-5 sm:py-5 sm:text-[15px]"
      role="note"
      aria-label={`Archival vaccine queue status for ${region.displayName}`}
    >
      <p className="font-medium">{region.headline}</p>
      <p className="mt-3">
        Contact your local health authority (
        <a
          href={region.officialAuthorityUrl}
          className="font-medium text-primary underline-offset-2 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {region.officialAuthorityLabel}
        </a>
        ) for information on currently distributed vaccines in{' '}
        {region.displayName}.
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-5">
        <li>
          Learn about contagious disease modeling with the{' '}
          <Link
            href={SIR_HREF}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            {SIR_LABEL}
          </Link>
          .
        </li>
        <li>
          Maintain a healthy weight to support immunity with the{' '}
          <Link
            href={BMI_HREF}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            {BMI_LABEL}
          </Link>
          .
        </li>
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">
        No editable eligibility questions, queue ranks, delivery dates, or
        numeric results appear on this archival {region.displayName} page.
      </p>
    </div>
  );
}
