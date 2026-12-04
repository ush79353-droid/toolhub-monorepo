import type { BasdaiResult } from './types';

const BAND_STYLE: Record<BasdaiResult['band'], string> = {
  controlled: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  active: 'border-amber-200 bg-amber-50 text-amber-950',
  incomplete: 'border-border bg-muted/20 text-muted-foreground',
};

interface Props {
  result: BasdaiResult | null;
  answeredCount: number;
}

export function BasdaiResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? 'Answer all six questions (past week, 0–10) to see the BASDAI score.'
          : `Answered ${answeredCount} of 6 — finish every question for the score.`}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div
        className={`rounded-xl border px-4 py-3 text-center ${BAND_STYLE[result.band]}`}
      >
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          BASDAI score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">
          {result.formattedScore}
          <span className="text-sm font-medium opacity-70"> / 10</span>
        </p>
        <p className="mt-1 text-xs leading-relaxed">{result.bandLabel}</p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
