import type { A1cHemoglobinResult } from './types';

const CATEGORY_STYLE: Record<
  A1cHemoglobinResult['category'],
  string
> = {
  normal: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  prediabetes: 'border-amber-200 bg-amber-50 text-amber-900',
  diabetes: 'border-rose-200 bg-rose-50 text-rose-900',
  unknown: 'border-border bg-muted/20 text-muted-foreground',
};

interface Props {
  result: A1cHemoglobinResult | null;
}

export function A1cHemoglobinResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter HbA1c or average blood sugar to see the paired estimate and ADA
        category band.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div
        className={`rounded-xl border px-4 py-3 text-center ${CATEGORY_STYLE[result.category]}`}
      >
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          Category (ADA HbA1c cut-points)
        </p>
        <p className="mt-1 text-lg font-semibold">{result.categoryLabel}</p>
        <p className="mt-1 text-xs opacity-80">
          A1c {result.formattedA1c}% · eAG {result.formattedEag}{' '}
          {result.glucoseUnit}
        </p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
