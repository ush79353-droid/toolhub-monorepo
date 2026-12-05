import type { PediatricEpworthResult } from './types';

interface Props {
  result: PediatricEpworthResult | null;
  answeredCount: number;
}

function bandTone(bandId: PediatricEpworthResult['bandId']): string {
  switch (bandId) {
    case 'lowerNormal':
      return 'border-emerald-200 bg-emerald-50 text-emerald-900';
    case 'higherNormal':
      return 'border-lime-200 bg-lime-50 text-lime-950';
    case 'mildExcessive':
      return 'border-amber-200 bg-amber-50 text-amber-950';
    case 'moderateExcessive':
      return 'border-orange-200 bg-orange-50 text-orange-950';
    case 'severeExcessive':
      return 'border-rose-200 bg-rose-50 text-rose-950';
  }
}

export function PediatricEpworthResults({ result, answeredCount }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        {answeredCount === 0
          ? 'Rate every situation (Never–High) for the ESS-CHAD total (0–24).'
          : `Answered ${answeredCount} of 8 — finish every situation for the total.`}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div
        className={`rounded-xl border px-4 py-3 text-center ${bandTone(result.bandId)}`}
      >
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          Total score
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">
          {result.total}
          <span className="text-sm font-medium opacity-70"> / 24</span>
        </p>
        <p className="mt-1 text-xs leading-relaxed">{result.bandLabel}</p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
