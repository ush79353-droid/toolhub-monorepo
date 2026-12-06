import type { AftResult } from './types';

interface Props {
  result: AftResult | null;
}

export function AftResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter all required events to see AFT points and pass status.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          AFT score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.total}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {result.standardPassed
            ? `Pass (need ≥${result.minRequired} total, ≥60/event)`
            : `Fail (need ≥${result.minRequired} total, ≥60/event)`}
        </p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {result.standardsLabel}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
        <p className="font-semibold">Event points</p>
        <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
          {result.events.map((e) => (
            <li key={e.key} className="flex justify-between gap-2">
              <span>{e.label}</span>
              <span className="tabular-nums text-accent">
                {e.points == null ? e.detail ?? '—' : e.points}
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
