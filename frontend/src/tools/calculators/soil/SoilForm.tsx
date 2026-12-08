'use client';

import type { SoilFieldErrors, SoilInput, SoilResult } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';
const radioRow = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: SoilInput;
  errors: SoilFieldErrors;
  result: SoilResult | null;
  onChange: (input: SoilInput) => void;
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
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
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
          aria-invalid={Boolean(error)}
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function SoilForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SoilInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          How much soil do you need?
        </h3>
        <Num
          id="soil-l"
          label="Length"
          value={input.lengthM}
          unit="m"
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Num
          id="soil-w"
          label="Width"
          value={input.widthM}
          unit="m"
          error={errors.widthM}
          onChange={(widthM) => set({ widthM })}
        />
        <div>
          <p className={labelClass}>Area</p>
          <div className={readClass}>
            {result ? `${result.areaM2} m²` : '—'}
          </div>
        </div>
        <Num
          id="soil-d"
          label="Depth"
          value={input.depthCm}
          unit="cm"
          error={errors.depthCm}
          onChange={(depthCm) => set({ depthCm })}
        />
        <div>
          <p className={labelClass}>Volume needed</p>
          <div className={readClass}>
            {result ? `${result.volumeM3} m³` : '—'}
          </div>
        </div>
        <Num
          id="soil-den"
          label="Density"
          value={input.densityKgPerM3}
          unit="kg/m³"
          error={errors.densityKgPerM3}
          onChange={(densityKgPerM3) => set({ densityKgPerM3 })}
        />
        <div>
          <p className={labelClass}>Weight needed</p>
          <div className={readClass}>
            {result ? `${result.weightTonnes} t` : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          How much will the soil cost you?
        </h3>
        <fieldset>
          <legend className={labelClass}>Price basis</legend>
          <div className={radioRow}>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="soilPrice"
                checked={input.priceMode === 'volume'}
                onChange={() => set({ priceMode: 'volume' })}
              />
              Per m³
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="soilPrice"
                checked={input.priceMode === 'mass'}
                onChange={() => set({ priceMode: 'mass' })}
              />
              Per tonne
            </label>
          </div>
        </fieldset>
        {input.priceMode === 'volume' ? (
          <Num
            id="soil-pv"
            label="Price per unit volume"
            value={input.pricePerM3Pkr}
            unit="PKR/m³"
            error={errors.pricePerM3Pkr}
            onChange={(pricePerM3Pkr) => set({ pricePerM3Pkr })}
          />
        ) : (
          <Num
            id="soil-pm"
            label="Price per unit mass"
            value={input.pricePerTonnePkr}
            unit="PKR/t"
            error={errors.pricePerTonnePkr}
            onChange={(pricePerTonnePkr) => set({ pricePerTonnePkr })}
          />
        )}
        <div>
          <p className={labelClass}>Total cost</p>
          <div className={readClass}>
            {result?.totalCostPkr != null ? `PKR ${result.totalCostPkr}` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
