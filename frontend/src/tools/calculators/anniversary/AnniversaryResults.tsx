'use client';

import { formatAnniversaryResult } from './calculation';
import type { AnniversaryResult } from './types';

interface Props {
  result: AnniversaryResult | null;
  detailsOpen: boolean;
  giftsOpen: boolean;
  onToggleDetails: () => void;
  onToggleGifts: () => void;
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

export function AnniversaryResults({
  result,
  detailsOpen,
  giftsOpen,
  onToggleDetails,
  onToggleGifts,
}: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-sm text-muted-foreground"
        role="status"
      >
        Select an anniversary date to see elapsed time and your next milestone.
      </div>
    );
  }

  const upcomingMilestones = result.milestones.filter((m) => !m.completed);

  return (
    <div className="space-y-4" aria-live="polite">
      <div className="rounded-2xl border border-border bg-muted/20 p-4">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          {result.isFutureStart ? 'First date countdown' : 'Celebrating for'}
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.isFutureStart
            ? `${result.daysUntilNextAnniversary.toLocaleString('en-US')} days`
            : formatAnniversaryResult(result)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{result.statusMessage}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Metric label="Original date" value={result.anniversaryDateLabel} />
        <Metric
          label="Next anniversary"
          value={result.nextAnniversaryLabel}
        />
        <Metric
          label="Days until next"
          value={result.daysUntilNextAnniversary.toLocaleString('en-US')}
        />
        <Metric
          label="Weekday"
          value={result.nextAnniversaryWeekday}
        />
      </div>

      {result.isWeddingContext && result.traditionalGiftNext ? (
        <div className="rounded-xl border border-border bg-white px-3 py-3 text-sm text-accent">
          <p className="font-semibold">
            Gift guide for anniversary #{result.nextAnniversaryNumber}
          </p>
          <p className="mt-1 text-muted-foreground">
            Traditional: {result.traditionalGiftNext} · Modern:{' '}
            {result.modernGiftNext}
          </p>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleDetails}
          aria-expanded={detailsOpen}
        >
          More details & milestones
          <span className="text-xs font-normal text-muted-foreground">
            {detailsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {detailsOpen ? (
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <p>As of {result.asOfDateLabel}</p>
            {!result.isFutureStart ? (
              <>
                <p>
                  Total days elapsed:{' '}
                  {result.totalDaysElapsed?.toLocaleString('en-US')}
                </p>
                <p>
                  Days since last observance:{' '}
                  {result.daysSinceLastAnniversary ?? '—'}
                </p>
                <p>
                  Last observance: {result.lastAnniversaryLabel ?? '—'}
                </p>
              </>
            ) : null}
            <p className="font-medium text-accent">Upcoming milestones</p>
            {upcomingMilestones.length === 0 ? (
              <p>All listed milestones are already reached.</p>
            ) : (
              <ul className="list-disc space-y-1 pl-5">
                {upcomingMilestones.slice(0, 6).map((m) => (
                  <li key={m.yearNumber}>
                    {m.yearNumber}
                    {m.yearNumber === 1
                      ? 'st'
                      : m.yearNumber === 2
                        ? 'nd'
                        : m.yearNumber === 3
                          ? 'rd'
                          : 'th'}{' '}
                    — {m.label}
                    {m.daysUntil != null
                      ? ` · ${m.daysUntil.toLocaleString('en-US')} days`
                      : ''}
                  </li>
                ))}
              </ul>
            )}
            <p className="text-xs">{result.modelNote}</p>
          </div>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={onToggleGifts}
          aria-expanded={giftsOpen}
        >
          Gift associations (selected milestones)
          <span className="text-xs font-normal text-muted-foreground">
            {giftsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {giftsOpen ? (
          <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
            {result.milestones
              .filter((m) =>
                [1, 5, 10, 15, 20, 25, 30, 40, 50, 60, 70].includes(m.yearNumber)
              )
              .map((m) => (
                <li key={m.yearNumber}>
                  Year {m.yearNumber}: {m.traditionalGift} / {m.modernGift}
                </li>
              ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
