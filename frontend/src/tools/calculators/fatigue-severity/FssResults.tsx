import type { FssResult } from './types';

interface Props {
  result: FssResult | null;
  answeredCount: number;
}

export function FssResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? 'Rate every statement (1–7) for the FSS mean (1–7) and total (9–63).'
          : `Answered ${answeredCount} of 9 — finish every statement for the score.`}
      </p>
    );
  }

  const tone = result.aboveThreshold
    ? 'border-amber-200 bg-amber-50 text-amber-950'
    : 'border-emerald-200 bg-emerald-50 text-emerald-900';

  return (
    <div className="space-y-3">
      <div className={`rounded-xl border px-4 py-3 text-center ${tone}`}>
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          Fatigue Severity Score (mean)
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">
          {result.mean.toFixed(2)}
          <span className="text-sm font-medium opacity-70"> / 7</span>
        </p>
        <p className="mt-1 text-xs tabular-nums opacity-80">
          Total {result.total} / 63
        </p>
        <p className="mt-1 text-xs leading-relaxed">{result.bandLabel}</p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
