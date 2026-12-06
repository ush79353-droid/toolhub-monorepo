import type { AcftResult } from './types';

interface Props {
  result: AcftResult | null;
}

export function AcftResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter all six event results to see the historical ACFT score.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          ACFT score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.total}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {result.categoryPassed
            ? `Passed category (min ${result.minRequired}/event)`
            : `Below category minimum (${result.minRequired}/event)`}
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
                {e.passed ? '' : ' · fail'}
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
