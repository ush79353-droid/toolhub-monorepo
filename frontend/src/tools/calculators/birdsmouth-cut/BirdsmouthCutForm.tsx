'use client';

import type {
  BirdsmouthCutFieldErrors,
  BirdsmouthCutInput,
  BirdsmouthCutResult,
  PitchMode,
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
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: BirdsmouthCutInput;
  errors: BirdsmouthCutFieldErrors;
  result: BirdsmouthCutResult | null;
  onChange: (input: BirdsmouthCutInput) => void;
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
      <label className={labelClass} htmlFor={`bm-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`bm-${id}`}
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

export function BirdsmouthCutForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BirdsmouthCutInput>) =>
    onChange({ ...input, ...patch });

  const modes: { id: PitchMode; label: string }[] = [
    { id: 'angle', label: 'Angle θ' },
    { id: 'percent', label: 'Percent' },
    { id: 'x12', label: 'x:12' },
  ];

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Birdsmouth geometry from building width, ridge thickness, pitch, seat
        cut, and overhang. Pitch modes are equivalent (% = 100·tan θ).
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Roof details</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="w"
            label="Building width (W)"
            unit="m"
            value={input.buildingWidthM}
            error={errors.buildingWidthM}
            onChange={(buildingWidthM) => set({ buildingWidthM })}
          />
          <Field
            id="ridge"
            label="Ridge board thickness"
            unit="cm"
            value={input.ridgeThicknessCm}
            error={errors.ridgeThicknessCm}
            onChange={(ridgeThicknessCm) => set({ ridgeThicknessCm })}
          />
        </div>

        <fieldset>
          <legend className={labelClass}>Roof pitch entry</legend>
          <div className="mb-2 flex flex-wrap gap-3">
            {modes.map((m) => (
              <label
                key={m.id}
                className="flex items-center gap-1.5 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="bm-pitch-mode"
                  checked={input.pitchMode === m.id}
                  onChange={() => set({ pitchMode: m.id })}
                />
                {m.label}
              </label>
            ))}
          </div>
          {input.pitchMode === 'angle' ? (
            <Field
              id="theta"
              label="Roof pitch angle (θ)"
              unit="deg"
              value={input.pitchAngleDeg}
              error={errors.pitchAngleDeg}
              onChange={(pitchAngleDeg) => set({ pitchAngleDeg })}
            />
          ) : null}
          {input.pitchMode === 'percent' ? (
            <Field
              id="pct"
              label="Roof pitch (%)"
              unit="%"
              value={input.pitchPercent}
              error={errors.pitchPercent}
              onChange={(pitchPercent) => set({ pitchPercent })}
            />
          ) : null}
          {input.pitchMode === 'x12' ? (
            <Field
              id="x12"
              label="Roof pitch (x:12)"
              unit="x"
              value={input.pitchX12}
              error={errors.pitchX12}
              onChange={(pitchX12) => set({ pitchX12 })}
            />
          ) : null}
        </fieldset>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="cs"
            label="Seat cut length (cₛ)"
            unit="cm"
            value={input.seatCutCm}
            error={errors.seatCutCm}
            onChange={(seatCutCm) => set({ seatCutCm })}
          />
          <Field
            id="o"
            label="Overhang distance (O)"
            unit="m"
            value={input.overhangM}
            error={errors.overhangM}
            onChange={(overhangM) => set({ overhangM })}
          />
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      {result ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Results</h3>
          <ResultRow label="Pitch angle θ" value={String(result.thetaDeg)} unit="°" />
          <ResultRow
            label="Pitch %"
            value={String(result.pitchPercent)}
            unit="%"
          />
          <ResultRow
            label="Pitch x:12"
            value={String(result.pitchX12)}
            unit=":12"
          />
          <ResultRow label="Rafter run X" value={String(result.runXM)} unit="m" />
          <ResultRow label="Rafter rise Y" value={String(result.riseYM)} unit="m" />
          <ResultRow
            label="Rafter segment length"
            value={String(result.segmentLengthM)}
            unit="m"
          />
          <ResultRow
            label="Total rafter length"
            value={String(result.rafterLengthM)}
            unit="m"
          />
          <ResultRow
            label="Heel cut depth cₕ"
            value={String(result.heelCutCm)}
            unit="cm"
          />
          <ResultRow
            label="Min rafter depth"
            value={String(result.minRafterDepthCm)}
            unit="cm"
          />
          <ResultRow
            label="Min ridge board depth"
            value={String(result.minRidgeDepthCm)}
            unit="cm"
          />
          <ResultRow
            label="Height above plate y"
            value={String(result.heightAbovePlateCm)}
            unit="cm"
          />
          <p className="pt-2 text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        </div>
      ) : null}
    </div>
  );
}
