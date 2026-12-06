import type { OsteoporosisRiskResult } from './types';

interface Props {
  result: OsteoporosisRiskResult | null;
}

export function OsteoporosisRiskResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Select sex and enter age and weight to see the Osteoporosis
        Self-assessment Tool (OST) score. Fields stay blank until you enter
        values — nothing is prefilled.
      </p>
    );
  }

  const bandTone =
    result.femaleRiskBand === 'high'
      ? 'border-rose-200 bg-rose-50/70'
      : result.femaleRiskBand === 'moderate'
        ? 'border-amber-200 bg-amber-50/70'
        : result.femaleRiskBand === 'low'
          ? 'border-emerald-200 bg-emerald-50/70'
          : 'border-border bg-[#e8f4fa]';

  return (
    <div className="space-y-3">
      <div className={`rounded-xl border px-4 py-4 ${bandTone}`}>
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Osteoporosis risk score — OST
        </p>
        <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
          {result.formattedOstScore}
        </p>
        {result.riskBandLabel ? (
          <p className="mt-2 text-center text-sm font-medium text-accent">
            {result.riskBandLabel} (women teaching bands)
          </p>
        ) : (
          <p className="mt-2 text-center text-sm font-medium text-accent">
            Numeric OST only (no male three-tier band)
          </p>
        )}
      </div>

      <p className="text-sm leading-relaxed text-accent">
        {result.interpretation}
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
