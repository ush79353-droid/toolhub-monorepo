import type { NavyPrtResult } from './types';

interface Props {
  result: NavyPrtResult | null;
}

export function NavyPrtResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter sex, age, elevation, push-ups, plank time, and your cardio result
        to see PRT points and performance level.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Navy PRT score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.total}
          <span className="text-base font-normal text-muted-foreground">
            {' '}
            / 300
          </span>
        </p>
        <p className="mt-1 text-sm font-medium text-accent">
          {result.performance.label}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {result.passed
            ? 'Pass (≥45 per event, ≥135 total)'
            : 'Fail (probationary minimum not met on every event)'}
          {' · '}
          Avg {result.average}/100 per event
        </p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Age band {result.ageBand} · {result.standardsLabel}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
        <p className="font-semibold">Event points</p>
        <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
          {result.events.map((e) => (
            <li key={e.key} className="flex justify-between gap-2">
              <span>{e.label}</span>
              <span className="tabular-nums text-accent">
                {e.points}
                {e.passed ? '' : ' · below 45'}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}