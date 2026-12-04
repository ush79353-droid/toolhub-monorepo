import type { BergResult } from './types';

const BAND_STYLE: Record<BergResult['band'], string> = {
  low: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  medium: 'border-amber-200 bg-amber-50 text-amber-950',
  high: 'border-rose-200 bg-rose-50 text-rose-900',
  incomplete: 'border-border bg-muted/20 text-muted-foreground',
};

interface Props {
  result: BergResult | null;
  answeredCount: number;
}

export function BergResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? 'Score all 14 Berg tasks (0–4 each) to see the total (0–56).'
          : `Scored ${answeredCount} of 14 — finish every task for the Berg total.`}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div
        className={`rounded-xl border px-4 py-3 text-center ${BAND_STYLE[result.band]}`}
      >
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          Berg score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">
          {result.total}
          <span className="text-sm font-medium opacity-70"> / 56</span>
        </p>
        <p className="mt-1 text-xs leading-relaxed">{result.bandLabel}</p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
