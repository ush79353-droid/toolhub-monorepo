'use client';

import { formatVoltageResult } from './calculation';
import type { VoltageDropResult } from './types';

interface Props {
  result: VoltageDropResult;
}

export function VoltageDropResults({ result }: Props) {
  return (
    <div
      className="rounded-xl border border-border bg-muted/25 p-4"
      aria-live="polite"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {result.primaryLabel}
      </p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-accent sm:text-[1.75rem]">
        {result.primaryValue}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        {formatVoltageResult(result.voltageDropPercent)}% of source ·{' '}
        {result.methodLabel}
      </p>

      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Source voltage</dt>
          <dd className="font-medium text-accent">
            {formatVoltageResult(result.sourceVoltage)} V
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Receiving voltage</dt>
          <dd className="font-medium text-accent">
            {formatVoltageResult(result.receivingVoltage)} V
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Load current</dt>
          <dd className="font-medium text-accent">
            {formatVoltageResult(result.loadCurrent)} A
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Wire</dt>
          <dd className="font-medium text-accent">
            {result.material} · {result.wireSizeLabel}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Phase</dt>
          <dd className="font-medium text-accent">{result.phaseLabel}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">One-way distance</dt>
          <dd className="font-medium text-accent">
            {formatVoltageResult(result.distanceOneWay)} {result.distanceUnit} ·{' '}
            {result.conductorSets} set
            {result.conductorSets === 1 ? '' : 's'}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Resistance</dt>
          <dd className="font-medium text-accent">
            {formatVoltageResult(result.resistancePerUnit)}{' '}
            {result.resistanceUnitLabel}
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Reactance</dt>
          <dd className="font-medium text-accent">
            {formatVoltageResult(result.reactancePerUnit)}{' '}
            {result.resistanceUnitLabel}
          </dd>
        </div>
        {result.powerFactor != null ? (
          <div>
            <dt className="text-muted-foreground">Power factor</dt>
            <dd className="font-medium text-accent">
              {formatVoltageResult(result.powerFactor)}
            </dd>
          </div>
        ) : null}
      </dl>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {result.guidelineNote}
      </p>
    </div>
  );
}
