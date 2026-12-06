import type { TargetHeartRateResult } from './types';

interface Props {
  result: TargetHeartRateResult | null;
}

export function TargetHeartRateResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter age to estimate Karvonen target heart rate. Resting rate defaults
        to 70 bpm and intensity to 55% (moderate) — age stays blank until you
        enter it.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Target heart rate
        </p>
        <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
          {result.targetBpmRounded}{' '}
          <span className="text-lg font-medium">bpm</span>
        </p>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          {result.zoneLabel} · intensity{' '}
          {Math.round(result.intensityFraction * 100)}%
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-2 text-sm text-accent">
        <div className="rounded-lg border border-border px-3 py-2">
          <dt className="text-xs text-muted-foreground">Max HR (220−age)</dt>
          <dd className="font-medium tabular-nums">{result.maxHr} bpm</dd>
        </div>
        <div className="rounded-lg border border-border px-3 py-2">
          <dt className="text-xs text-muted-foreground">Heart-rate reserve</dt>
          <dd className="font-medium tabular-nums">{result.reserve} bpm</dd>
        </div>
      </dl>
      <p className="text-sm leading-relaxed text-accent">
        {result.interpretation}
      </p>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
