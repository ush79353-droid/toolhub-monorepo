import type { AldreteResult } from './types';

const BAND_STYLE: Record<AldreteResult['band'], string> = {
  ready: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  observe: 'border-amber-200 bg-amber-50 text-amber-950',
  incomplete: 'border-border bg-muted/20 text-muted-foreground',
};

interface Props {
  result: AldreteResult | null;
  answeredCount: number;
}

export function AldreteResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? 'Select all five categories to see the Aldrete score (0–10).'
          : `Selected ${answeredCount} of 5 categories — finish every item for the total.`}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div
        className={`rounded-xl border px-4 py-3 text-center ${BAND_STYLE[result.band]}`}
      >
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          Aldrete score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">
          {result.total}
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
