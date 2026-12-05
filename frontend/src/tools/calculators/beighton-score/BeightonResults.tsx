import type { BeightonResult } from './types';

interface Props {
  result: BeightonResult | null;
  answeredCount: number;
}

export function BeightonResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? 'Answer Yes or No for all nine maneuvers to see the Beighton score (0–9).'
          : `Answered ${answeredCount} of 9 — finish every maneuver for the total.`}
      </p>
    );
  }

  const highlight =
    result.total >= 4
      ? 'border-amber-200 bg-amber-50 text-amber-950'
      : 'border-emerald-200 bg-emerald-50 text-emerald-900';

  return (
    <div className="space-y-3">
      <div className={`rounded-xl border px-4 py-3 text-center ${highlight}`}>
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          Beighton score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">
          {result.total}
          <span className="text-sm font-medium opacity-70"> / 9</span>
        </p>
        <p className="mt-1 text-xs leading-relaxed">{result.bandLabel}</p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
