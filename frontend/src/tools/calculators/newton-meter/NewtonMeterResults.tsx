'use client';

import { formatTorque } from './calculation';
import { NEWTON_METERS_PER_FOOT_POUND, type NewtonMeterResult, type TorqueUnit } from './types';

const UNIT_LABEL: Record<TorqueUnit, string> = {
  Nm: 'N·m',
  kNm: 'kN·m',
  mNm: 'mN·m',
  Ncm: 'N·cm',
  Nmm: 'N·mm',
  ftlbf: 'ft·lbf',
  inlbf: 'in·lbf',
  kgfm: 'kgf·m',
  kgfcm: 'kgf·cm',
};

interface NewtonMeterResultsProps {
  result: NewtonMeterResult | null;
  invalid: boolean;
  copied: boolean;
  shared: boolean;
  canShare: boolean;
  onCopy: () => void;
  onShare: () => void;
}

export function NewtonMeterResults({
  result,
  invalid,
  copied,
  shared,
  canShare,
  onCopy,
  onShare,
}: NewtonMeterResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid torque in either field to convert.
      </p>
    );
  }

  if (!result) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Results appear here after you enter a torque.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Conversion
        </p>
        <p className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-accent sm:text-3xl">
          {formatTorque(result.first)} {UNIT_LABEL[result.firstUnit]} ={' '}
          {formatTorque(result.second)} {UNIT_LABEL[result.secondUnit]}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Canonical {formatTorque(result.nm)} N·m · 1 ft·lbf ={' '}
          {formatTorque(NEWTON_METERS_PER_FOOT_POUND)} N·m
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Torque units only. Not joules, not newtons of force, not shaft power.
        </p>
      </div>

</div>
  );
}
