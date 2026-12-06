import type { PediatricEpinephrineResult } from './types';

interface Props {
  result: PediatricEpinephrineResult | null;
}

export function PediatricEpinephrineResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Select indication/route and enter weight (left blank by default) to see
        the educational epinephrine dose and volume for the matching
        concentration.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {result.contextLabel}
        </p>
        <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
          {result.formattedVolumeMl}{' '}
          <span className="text-lg font-medium">mL</span>
        </p>
        <p className="mt-2 text-center text-sm text-accent">
          Epinephrine {result.formattedDoseMg} mg ({result.doseMgPerKg} mg/kg
          {result.capped ? ', capped' : ''})
        </p>
        <p className="mt-1 text-center text-xs text-muted-foreground">
          Recommended solution: {result.concentrationLabel}
        </p>
        <p className="mt-1 text-center text-xs text-muted-foreground">
          Educational maximum for this context: {result.maxDoseMg} mg
          {result.capped ? ' (applied)' : ''}
        </p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.sourceNote}
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
