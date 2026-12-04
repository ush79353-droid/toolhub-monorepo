import type { AhiResult } from './types';

const SEVERITY_STYLE: Record<AhiResult['severity'], string> = {
  normal: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  mild: 'border-amber-200 bg-amber-50 text-amber-900',
  moderate: 'border-orange-200 bg-orange-50 text-orange-900',
  severe: 'border-rose-200 bg-rose-50 text-rose-900',
  unknown: 'border-border bg-muted/20 text-muted-foreground',
};

interface Props {
  result: AhiResult | null;
}

export function AhiResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter apnea and hypopnea counts plus sleep duration to see AHI
        (events/hour) and the adult educational band.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div
        className={`rounded-xl border px-4 py-3 text-center ${SEVERITY_STYLE[result.severity]}`}
      >
        <p className="text-xs font-medium uppercase tracking-wide opacity-80">
          AHI (events/hour)
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">
          {result.formattedAhi}
        </p>
        <p className="mt-1 text-sm font-medium">{result.severityLabel}</p>
        <p className="mt-1 text-xs opacity-80">
          {result.totalEvents} events · {result.sleepHoursExact.toFixed(2)} h
          sleep
        </p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
