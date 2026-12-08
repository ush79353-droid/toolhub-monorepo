'use client';

import { VEGETABLE_CROPS } from './crops';
import {
  defaultSeedDistanceCm,
  type VegetableYieldFieldErrors,
  type VegetableYieldInput,
  type VegetableYieldResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: VegetableYieldInput;
  errors: VegetableYieldFieldErrors;
  result: VegetableYieldResult | null;
  onChange: (input: VegetableYieldInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        {unit ? (
          <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Readout({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span className="flex-1">{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function VegetableYieldForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<VegetableYieldInput>) =>
    onChange({ ...input, ...patch });

  const setCrop = (cropId: string) => {
    set({
      cropId,
      seedDistanceCm: defaultSeedDistanceCm(cropId),
    });
  };

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="vy-crop">
            Choose crop
          </label>
          <select
            id="vy-crop"
            className={selectClass}
            value={input.cropId}
            onChange={(e) => setCrop(e.target.value)}
          >
            {VEGETABLE_CROPS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <Num
          id="vy-length"
          label="Length of rows"
          value={input.lengthOfRowsM}
          unit="m"
          onChange={(lengthOfRowsM) => set({ lengthOfRowsM })}
        />
        <Num
          id="vy-rows"
          label="Number of rows"
          value={input.numberOfRows}
          unit=""
          onChange={(numberOfRows) => set({ numberOfRows })}
        />
        <Num
          id="vy-seed"
          label="Seed distance (station distance)"
          value={input.seedDistanceCm}
          unit="cm"
          onChange={(seedDistanceCm) => set({ seedDistanceCm })}
        />
        <Readout
          label="Expected yield"
          value={result ? String(result.expectedYieldKg) : '—'}
          unit="kg"
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Farm / garden dimensions
        </p>
        <Readout
          label="Required length"
          value={result ? String(result.requiredLengthM) : '—'}
          unit="m"
        />
        <Readout
          label="Required width"
          value={result ? String(result.requiredWidthM) : '—'}
          unit="m"
        />
        <Readout
          label="Required area"
          value={result ? String(result.requiredAreaM2) : '—'}
          unit="m²"
        />
      </div>

      {result ? (
        <p className="text-sm text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? <FieldError message={errors.form} /> : null}
      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </div>
  );
}
