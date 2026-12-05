import type { GlycemicLoadResult } from './types';

interface Props {
  result: GlycemicLoadResult | null;
}

function tone(band: GlycemicLoadResult['band']): string {
  if (band === 'low') return 'border-emerald-200 bg-emerald-50 text-emerald-900';
  if (band === 'medium') return 'border-amber-200 bg-amber-50 text-amber-950';
  return 'border-rose-200 bg-rose-50 text-rose-950';
}

export function GlycemicLoadResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter GI and available carbohydrate grams to compute glycemic load (GL =
        GI × carbs ÷ 100).
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className={`rounded-xl border px-4 py-3 text-center ${tone(result.band)}`}>
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          Glycemic load
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">
          {result.formattedGl}
        </p>
        <p className="mt-1 text-xs">{result.bandLabel}</p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
