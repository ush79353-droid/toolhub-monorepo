import type { PediatricDoseResult } from './types';

interface Props {
  result: PediatricDoseResult | null;
}

export function PediatricDoseResults({ result }: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter the prescribed dose (no clinical default), frequency, weight when
        needed, and labeled concentration to see mL per dose and daily volume.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
        <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Dosage (volume)
        </p>
        <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
          {result.formattedMlPerDose}{' '}
          <span className="text-lg font-medium">mL / dose</span>
        </p>
        <p className="mt-2 text-center text-sm font-medium text-accent">
          Daily dosage: {result.formattedMlPerDay} mL / 24 h
        </p>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          {result.basisLabel} · {result.frequencyLabel} · conc.{' '}
          {result.concentrationMgPerMl.toFixed(4).replace(/\.?0+$/, '')} mg/mL
        </p>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
