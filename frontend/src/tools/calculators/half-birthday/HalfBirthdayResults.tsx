'use client';

import type { HalfBirthdayResult } from './types';

interface Props {
  result: HalfBirthdayResult | null;
}

export function HalfBirthdayResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-5 text-sm text-muted-foreground"
        role="status"
      >
        Enter a valid date of birth to see your next half birthday and next
        birthday.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Half birthday
        </p>
        <p className="mt-1 text-lg font-semibold text-accent">
          {result.contextualMessage}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {result.nextHalfBirthdayWeekday}, {result.nextHalfBirthdayLabel}
          {result.daysUntilHalf === 0
            ? ' — today!'
            : ` · ${result.daysUntilHalf} day${result.daysUntilHalf === 1 ? '' : 's'} away`}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Next birthday: {result.nextBirthdayWeekday},{' '}
          {result.nextBirthdayLabel}
          {result.daysUntilBirthday === 0
            ? ' — today!'
            : ` · ${result.daysUntilBirthday} day${result.daysUntilBirthday === 1 ? '' : 's'} away`}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
