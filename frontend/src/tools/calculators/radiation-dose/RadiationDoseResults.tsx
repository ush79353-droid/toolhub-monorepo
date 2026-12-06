import type { RadiationDoseResult } from './types';

interface Props {
  result: RadiationDoseResult | null;
}

export function RadiationDoseResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter natural, everyday, travel, and medical factors to estimate annual
        dose in mrem/year (and mSv/year).
      </p>
    );
  }

  const rows = [
    ['Natural', result.categories.natural, result.percents.natural],
    ['Everyday', result.categories.everyday, result.percents.everyday],
    ['Travel', result.categories.travel, result.percents.travel],
    ['Medical', result.categories.medical, result.percents.medical],
  ] as const;

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Annual radiation dose
        </p>
        <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
          {result.formattedTotalMrem}{' '}
          <span className="text-lg font-medium">mrem / yr</span>
        </p>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          {result.formattedTotalMsv} mSv / yr (100 mrem = 1 mSv)
        </p>
        <p className="mt-2 text-center text-sm text-accent">
          {result.comparisonSentence}
        </p>
      </div>

      <div className="space-y-2">
        {rows.map(([label, mrem, pct]) => (
          <div key={label}>
            <div className="mb-1 flex justify-between text-xs text-accent">
              <span>
                {label}: {mrem.toFixed(2)} mrem
              </span>
              <span>{pct.toFixed(1)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded bg-muted">
              <div
                className="h-full bg-sky-500/80"
                style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
