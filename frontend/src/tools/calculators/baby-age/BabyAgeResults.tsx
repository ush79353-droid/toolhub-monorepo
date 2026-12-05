'use client';

import { formatBabyAge } from './calculation';
import type { BabyAgeResult } from './types';

interface Props {
  result: BabyAgeResult | null;
  detailsOpen: boolean;
  calendarOpen: boolean;
  onToggleDetails: () => void;
  onToggleCalendar: () => void;
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-white px-3 py-2.5">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-lg font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function BabyAgeResults({
  result,
  detailsOpen,
  calendarOpen,
  onToggleDetails,
  onToggleCalendar,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Enter a birthdate on or before today to see your baby&apos;s age.
      </div>
    );
  }

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Your baby is
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {formatBabyAge(result.years, result.months, result.days)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{result.statusMessage}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Total months"
          value={`${result.totalMonths.toLocaleString('en-US')} months`}
        />
        <Metric
          label="Total weeks"
          value={`${result.totalWeeks.toLocaleString('en-US')} weeks (+${result.weekRemainderDays}d)`}
        />
        <Metric
          label="Total days"
          value={`${result.totalDays.toLocaleString('en-US')} days`}
        />
        <Metric
          label="Total hours"
          value={result.totalHours.toLocaleString('en-US')}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric
          label="Next month milestone"
          value={`${result.nextMonthNumber} mo · ${result.daysUntilNextMonth}d`}
        />
        <Metric
          label="Next birthday"
          value={`${result.daysUntilNextBirthday} days`}
        />
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleDetails}
          aria-expanded={detailsOpen}
        >
          More details
          <span className="text-xs font-normal text-muted-foreground">
            {detailsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {detailsOpen ? (
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <p>Birthdate: {result.birthDateLabel}</p>
            <p>As of: {result.referenceDateLabel}</p>
            <p>
              Decimal months ≈ {result.ageInMonthsDecimal.toFixed(2)}; decimal
              weeks ≈ {result.ageInWeeksDecimal.toFixed(2)}
            </p>
            <p>Next month date: {result.nextMonthMilestoneLabel}</p>
            <p>Next birthday: {result.nextBirthdayLabel}</p>
            <p className="font-medium text-accent">Day milestones</p>
            <ul className="list-disc pl-5">
              {result.dayMilestones.map((m) => (
                <li key={m.days}>
                  {m.label}:{' '}
                  {m.daysRemaining === 0
                    ? 'reached'
                    : `${m.daysRemaining.toLocaleString('en-US')} days left`}
                </li>
              ))}
            </ul>
            <p className="text-xs">{result.modelNote}</p>
          </div>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleCalendar}
          aria-expanded={calendarOpen}
        >
          Baby month calendar (0–24)
          <span className="text-xs font-normal text-muted-foreground">
            {calendarOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {calendarOpen ? (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-accent">
                  <th className="py-1.5 pr-2 font-semibold">Month</th>
                  <th className="py-1.5 pr-2 font-semibold">Date</th>
                  <th className="py-1.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {result.monthCalendar.map((row) => (
                  <tr key={row.month} className="border-b border-border/70">
                    <td className="py-1.5 pr-2 tabular-nums text-accent">
                      {row.month === 0 ? 'Birth' : `${row.month}`}
                    </td>
                    <td className="py-1.5 pr-2 text-muted-foreground">
                      {row.dateLabel}
                    </td>
                    <td className="py-1.5 capitalize text-muted-foreground">
                      {row.status}
                      {row.daysUntil != null && row.status === 'upcoming'
                        ? ` · ${row.daysUntil}d`
                        : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-muted-foreground">
              Month-end births clamp to the last day of shorter months (e.g. Jan
              31 → Feb 28/29).
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
