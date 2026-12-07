'use client';

import * as React from 'react';
import type {
  SpiralStaircaseFieldErrors,
  SpiralStaircaseInput,
  SpiralStaircaseResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: SpiralStaircaseInput;
  errors: SpiralStaircaseFieldErrors;
  result: SpiralStaircaseResult | null;
  onChange: (input: SpiralStaircaseInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`spiral-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`spiral-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function ResultRow({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-accent">
        {value}
        {unit ? (
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function SpiralStaircaseForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<SpiralStaircaseInput>) =>
    onChange({ ...input, ...patch });
  const [showOther, setShowOther] = React.useState(false);

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Plan spiral staircase steps, tread arcs, and helix lengths from diameters,
        rotation, rise, and a maximum riser. Educational layout aid only.
      </p>

      <Field
        id="inside"
        label="Inside diameter"
        unit="cm"
        value={input.insideDiameterCm}
        error={errors.insideDiameterCm}
        onChange={(insideDiameterCm) => set({ insideDiameterCm })}
      />
      <Field
        id="outside"
        label="Outside diameter"
        unit="cm"
        value={input.outsideDiameterCm}
        error={errors.outsideDiameterCm}
        onChange={(outsideDiameterCm) => set({ outsideDiameterCm })}
      />
      <Field
        id="rotation"
        label="Angle of rotation"
        unit="°"
        value={input.rotationDeg}
        error={errors.rotationDeg}
        onChange={(rotationDeg) => set({ rotationDeg })}
      />
      <Field
        id="rise"
        label="Total rise"
        unit="m"
        value={input.totalRiseM}
        error={errors.totalRiseM}
        onChange={(totalRiseM) => set({ totalRiseM })}
      />
      <Field
        id="maxRiser"
        label="Maximum riser rise"
        unit="cm"
        value={input.maxRiserCm}
        error={errors.maxRiserCm}
        onChange={(maxRiserCm) => set({ maxRiserCm })}
      />

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <ResultRow
          label="Number of steps"
          value={result ? String(result.steps) : '—'}
        />
        <ResultRow
          label="Actual riser rise"
          value={result ? result.actualRiserCm.toFixed(2) : '—'}
          unit="cm"
        />
        <ResultRow
          label="Tread depth check"
          value={result ? result.treadDepthCheckCm.toFixed(2) : '—'}
          unit="cm"
        />
        <ResultRow
          label="Tread angle"
          value={result ? result.treadAngleDeg.toFixed(2) : '—'}
          unit="°"
        />
        <ResultRow
          label="Tread length"
          value={result ? result.treadLengthCm.toFixed(2) : '—'}
          unit="cm"
        />
        <ResultRow
          label="Number of treads"
          value={result ? String(result.treads) : '—'}
        />
        <ResultRow
          label="Inner arc"
          value={result ? result.innerArcCm.toFixed(2) : '—'}
          unit="cm"
        />
        <ResultRow
          label="Outer arc"
          value={result ? result.outerArcCm.toFixed(2) : '—'}
          unit="cm"
        />
      </div>

      <div className="rounded-xl border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-left text-[13px] font-medium text-accent"
          onClick={() => setShowOther((v) => !v)}
          aria-expanded={showOther}
        >
          Other results
          <span className="text-xs text-muted-foreground">
            {showOther ? 'Hide' : 'Show'}
          </span>
        </button>
        {showOther ? (
          <div className="border-t border-border px-3 py-2">
            <ResultRow
              label="Handrail length"
              value={result ? result.handrailLengthCm.toFixed(2) : '—'}
              unit="cm"
            />
            <ResultRow
              label="Inner stringer length"
              value={result ? result.innerStringerLengthCm.toFixed(2) : '—'}
              unit="cm"
            />
            <ResultRow
              label="Inner stair angle"
              value={result ? result.innerStairAngleDeg.toFixed(2) : '—'}
              unit="°"
            />
            <ResultRow
              label="Outer stair angle"
              value={result ? result.outerStairAngleDeg.toFixed(2) : '—'}
              unit="°"
            />
            <ResultRow
              label="Headroom clearance"
              value={result ? result.headroomClearanceCm.toFixed(2) : '—'}
              unit="cm"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
