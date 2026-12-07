'use client';

import type {
  GambrelMethod,
  GambrelRoofFieldErrors,
  GambrelRoofInput,
  GambrelRoofResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: GambrelRoofInput;
  errors: GambrelRoofFieldErrors;
  result: GambrelRoofResult | null;
  onChange: (input: GambrelRoofInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
  disabled,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`gr-${id}`}>
        {label}
      </label>
      <div className={`${shellClass} ${disabled ? 'bg-muted/40' : ''}`}>
        <input
          id={`gr-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
          disabled={disabled}
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

function Readout({
  label,
  unit,
  value,
}: {
  label: string;
  unit: string;
  value: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

function fmt(n: number | undefined, d = 4): string {
  if (n === undefined || !Number.isFinite(n)) return '—';
  return n.toFixed(d);
}

export function GambrelRoofForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<GambrelRoofInput>) =>
    onChange({ ...input, ...patch });

  const setMethod = (method: GambrelMethod) => {
    if (method === 'half-circle') {
      set({ method, heightM: '', lowerRunM: '' });
    } else {
      set({ method });
    }
  };

  const setUpper = (upperAngleDeg: string) => {
    if (input.method === 'half-circle') {
      const n = Number(upperAngleDeg.trim());
      if (Number.isFinite(n) && upperAngleDeg.trim() !== '') {
        set({
          upperAngleDeg,
          lowerAngleDeg: String(n + 45),
        });
        return;
      }
      set({ upperAngleDeg, lowerAngleDeg: '' });
      return;
    }
    set({ upperAngleDeg });
  };

  const setLower = (lowerAngleDeg: string) => {
    if (input.method === 'half-circle') {
      const n = Number(lowerAngleDeg.trim());
      if (Number.isFinite(n) && lowerAngleDeg.trim() !== '') {
        set({
          lowerAngleDeg,
          upperAngleDeg: String(n - 45),
        });
        return;
      }
      set({ lowerAngleDeg, upperAngleDeg: '' });
      return;
    }
    set({ lowerAngleDeg });
  };

  const heightDisplay =
    input.method === 'half-circle' && result
      ? String(result.heightM)
      : input.method === 'half-circle' && input.widthM.trim() !== ''
        ? (() => {
            const w = Number(input.widthM);
            return Number.isFinite(w) && w > 0 ? String(w / 2) : input.heightM;
          })()
        : result
          ? String(result.heightM)
          : input.heightM;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni gambrel geometry in metres. Half-circle locks H = W/2 and θ = Φ +
        45°. Two-pitch needs both angles and lower run x₁. Overhangs default to
        0.
      </p>

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">
          Calculation method
        </legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          {(
            [
              ['half-circle', 'Half-circle method'],
              ['two-pitch', 'Two-pitch method'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="gr-method"
                checked={input.method === value}
                onChange={() => setMethod(value)}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Building</p>
        <Field
          id="L"
          label="Building length (L)"
          unit="m"
          value={input.lengthM}
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Field
          id="W"
          label="Building width (W)"
          unit="m"
          value={input.widthM}
          error={errors.widthM}
          onChange={(widthM) => set({ widthM })}
        />
        <Field
          id="H"
          label="Total roof height (H)"
          unit="m"
          value={heightDisplay}
          error={errors.heightM}
          onChange={(heightM) => set({ heightM })}
          disabled={input.method === 'half-circle'}
        />
        <Field
          id="e"
          label="Eaves overhang width (e)"
          unit="m"
          value={input.eavesM}
          error={errors.eavesM}
          onChange={(eavesM) => set({ eavesM })}
        />
        <Field
          id="g"
          label="Gable overhang length (g)"
          unit="m"
          value={input.gableM}
          error={errors.gableM}
          onChange={(gableM) => set({ gableM })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Upper roof segment (Φ)
        </p>
        <Field
          id="phi"
          label="Upper roof angle (Φ)"
          unit="°"
          value={input.upperAngleDeg}
          error={errors.upperAngleDeg}
          onChange={setUpper}
        />
        <Readout
          label="Upper roof pitch"
          unit="%"
          value={fmt(result?.upperPitchPercent)}
        />
        <Readout
          label="Upper roof pitch (x:12)"
          unit="—"
          value={fmt(result?.upperPitchX12)}
        />
        <Readout
          label="Upper run length (x₂)"
          unit="m"
          value={fmt(result?.upperRunM, 6)}
        />
        <Readout
          label="Upper rise height (y₂)"
          unit="m"
          value={fmt(result?.upperRiseM, 6)}
        />
        <Readout
          label="Upper rafter length (R₂)"
          unit="m"
          value={fmt(result?.upperRafterM, 6)}
        />
        <Readout
          label="Upper roof segment area (A₂)"
          unit="m²"
          value={fmt(result?.upperAreaM2)}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Lower roof segment (θ)
        </p>
        <Field
          id="theta"
          label="Lower roof angle (θ)"
          unit="°"
          value={input.lowerAngleDeg}
          error={errors.lowerAngleDeg}
          onChange={setLower}
        />
        {input.method === 'two-pitch' ? (
          <Field
            id="x1"
            label="Lower run length (x₁)"
            unit="m"
            value={input.lowerRunM}
            error={errors.lowerRunM}
            onChange={(lowerRunM) => set({ lowerRunM })}
          />
        ) : (
          <Readout
            label="Lower run length (x₁)"
            unit="m"
            value={fmt(result?.lowerRunM, 6)}
          />
        )}
        <Readout
          label="Lower roof pitch"
          unit="%"
          value={fmt(result?.lowerPitchPercent)}
        />
        <Readout
          label="Lower roof pitch (x:12)"
          unit="—"
          value={fmt(result?.lowerPitchX12)}
        />
        <Readout
          label="Lower rise height (y₁)"
          unit="m"
          value={fmt(result?.lowerRiseM, 6)}
        />
        <Readout
          label="Lower rafter length (R₁)"
          unit="m"
          value={fmt(result?.lowerRafterM, 6)}
        />
        <Readout
          label="Total lower rafter length (R₁t)"
          unit="m"
          value={fmt(result?.lowerRafterTotalM, 6)}
        />
        <Readout
          label="Lower roof segment area (A₁)"
          unit="m²"
          value={fmt(result?.lowerAreaM2)}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Totals</p>
        <Readout
          label="Total roof area (Aₜ)"
          unit="m²"
          value={fmt(result?.totalAreaM2)}
        />
        <Readout
          label="Approximate attic volume (V)"
          unit="m³"
          value={fmt(result?.atticVolumeM3)}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">{result.interpretation}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
