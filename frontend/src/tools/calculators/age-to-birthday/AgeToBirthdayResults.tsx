'use client';

import type { AgeToBirthdayResult } from './types';

interface Props {
  result: AgeToBirthdayResult;
}

export function AgeToBirthdayResults({ result }: Props) {
  return (
    <div
      className="rounded-xl border border-border bg-muted/25 p-4"
      aria-live="polite"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {result.primaryLabel}
      </p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-accent sm:text-[1.75rem]">
        {result.primaryValue}
      </p>

      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Date of birth</dt>
          <dd className="font-medium text-accent">
            {result.dateOfBirthLabel} ({result.dateOfBirthWeekday})
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Reference date</dt>
          <dd className="font-medium text-accent">
            {result.referenceDateLabel}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Age</dt>
          <dd className="font-medium text-accent">{result.ageLabel}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Completed months</dt>
          <dd className="font-medium text-accent">
            {result.totalMonths.toLocaleString('en-US')}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Total days lived</dt>
          <dd className="font-medium text-accent">
            {result.totalDays.toLocaleString('en-US')}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Total weeks</dt>
          <dd className="font-medium text-accent">
            {result.totalWeeks.toLocaleString('en-US')}
            {result.weekRemainderDays
              ? ` (+ ${result.weekRemainderDays} day${result.weekRemainderDays === 1 ? '' : 's'})`
              : ''}
          </dd>
        </div>
        {result.nextBirthdayLabel != null ? (
          <>
            <div>
              <dt className="text-muted-foreground">Next birthday</dt>
              <dd className="font-medium text-accent">
                {result.nextBirthdayLabel}
                {result.nextBirthdayWeekday
                  ? ` (${result.nextBirthdayWeekday})`
                  : ''}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Days until next birthday</dt>
              <dd className="font-medium text-accent">
                {result.daysUntilBirthday ?? '—'}
              </dd>
            </div>
          </>
        ) : null}
      </dl>
    </div>
  );
}
