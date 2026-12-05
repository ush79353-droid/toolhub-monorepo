'use client';

import type { GraduationByBirthdayResult } from './types';

interface Props {
  result: GraduationByBirthdayResult | null;
}

export function GraduationByBirthdayResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-5 text-sm text-muted-foreground"
        role="status"
      >
        Choose a state or district and enter a date of birth to estimate the
        high school graduation year.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Estimated graduation year
        </p>
        <p className="mt-1 text-lg font-semibold text-accent">
          Your estimated high school graduation year is{' '}
          {result.graduationYear}.
        </p>
        <dl className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          <div>
            <dt className="font-medium text-accent">Jurisdiction</dt>
            <dd>{result.jurisdictionName}</dd>
          </div>
          <div>
            <dt className="font-medium text-accent">Date of birth</dt>
            <dd>{result.birthDateLabel}</dd>
          </div>
          <div>
            <dt className="font-medium text-accent">School-entry rule</dt>
            <dd>{result.cutoffLabel}</dd>
          </div>
          <div>
            <dt className="font-medium text-accent">Kindergarten entry</dt>
            <dd>{result.kindergartenAcademicYear}</dd>
          </div>
          <div>
            <dt className="font-medium text-accent">High school entry</dt>
            <dd>{result.highSchoolAcademicYear}</dd>
          </div>
          <div>
            <dt className="font-medium text-accent">Graduation year</dt>
            <dd>{result.graduationYear}</dd>
          </div>
        </dl>

        <details className="mt-3">
          <summary className="cursor-pointer text-sm font-medium text-accent">
            Grade progression timeline
          </summary>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            {result.milestones.map((m) => (
              <li key={m.label}>
                {m.label}: {m.academicYearLabel}
              </li>
            ))}
            <li>Graduation: {result.graduationYear}</li>
          </ul>
        </details>
      </div>

      <p className="text-xs text-muted-foreground">{result.explanation}</p>
      {result.isDistrictEstimate || result.notes ? (
        <aside className="rounded-xl border border-border bg-muted/30 p-3 text-xs text-muted-foreground">
          {result.notes ??
            'This jurisdiction leaves entrance age to districts; the result is a state-level estimate.'}
        </aside>
      ) : null}
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      <p className="text-[11px] text-muted-foreground">
        Source: {result.cutoffSource}
      </p>
    </div>
  );
}
