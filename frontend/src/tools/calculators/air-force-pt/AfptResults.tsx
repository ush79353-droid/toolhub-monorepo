import type { AfptResult } from './types';

interface Props {
  result: AfptResult | null;
}

export function AfptResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter all required fields to see the legacy composite score.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-muted/25 px-4 py-3 text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Composite score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {result.composite}
          <span className="text-base font-normal text-muted-foreground">
            {' '}
            / 100
          </span>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {result.category}
          {result.passed ? ' · Pass' : ' · Fail'}
        </p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {result.standardsLabel}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm text-accent">
        <p className="font-semibold">Components</p>
        <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
          <li className="flex justify-between gap-2">
            <span>Body composition</span>
            <span className="tabular-nums text-accent">
              {result.bodyComposition} / 20
            </span>
          </li>
          <li className="flex justify-between gap-2">
            <span>Push-ups</span>
            <span className="tabular-nums text-accent">
              {result.pushUps} / 10
            </span>
          </li>
          <li className="flex justify-between gap-2">
            <span>Sit-ups</span>
            <span className="tabular-nums text-accent">
              {result.sitUps} / 10
            </span>
          </li>
          <li className="flex justify-between gap-2">
            <span>{result.aerobicLabel}</span>
            <span className="tabular-nums text-accent">
              {result.aerobicPoints} / 60
              {result.walkVo2 != null ? ` · VO₂ ${result.walkVo2}` : ''}
            </span>
          </li>
        </ul>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
