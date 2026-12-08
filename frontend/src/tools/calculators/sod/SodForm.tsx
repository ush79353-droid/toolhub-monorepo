'use client';

import type { SodFieldErrors, SodInput, SodResult } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: SodInput;
  errors: SodFieldErrors;
  result: SodResult | null;
  onChange: (input: SodInput) => void;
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

export function SodForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SodInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Field parameters</h3>
        <Num
          id="sod-l"
          label="Length"
          value={input.lengthM}
          unit="m"
          error={errors.lengthM}
          onChange={(lengthM) => set({ lengthM })}
        />
        <Num
          id="sod-w"
          label="Width"
          value={input.widthM}
          unit="m"
          error={errors.widthM}
          onChange={(widthM) => set({ widthM })}
        />
        <div>
          <p className={labelClass}>Total area</p>
          <div className={readClass}>
            {result ? `${result.fieldAreaM2} m²` : '—'}
          </div>
        </div>
        <Num
          id="sod-waste"
          label="Waste factor"
          value={input.wastePercent}
          unit="%"
          error={errors.wastePercent}
          onChange={(wastePercent) => set({ wastePercent })}
        />
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Roll parameters</h3>
        <Num
          id="sod-rl"
          label="Roll length"
          value={input.rollLengthM}
          unit="m"
          error={errors.rollLengthM}
          onChange={(rollLengthM) => set({ rollLengthM })}
        />
        <Num
          id="sod-rw"
          label="Roll width"
          value={input.rollWidthM}
          unit="m"
          error={errors.rollWidthM}
          onChange={(rollWidthM) => set({ rollWidthM })}
        />
        <div>
          <p className={labelClass}>Roll area</p>
          <div className={readClass}>
            {result ? `${result.rollAreaM2} m²` : '—'}
          </div>
        </div>
        <Num
          id="sod-price"
          label="Roll price"
          value={input.pricePerM2Pkr}
          unit="PKR/m²"
          error={errors.pricePerM2Pkr}
          onChange={(pricePerM2Pkr) => set({ pricePerM2Pkr })}
        />
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Number of rolls</p>
          <div className={readClass}>
            {result ? String(result.rollsNeeded) : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Total cost</p>
          <div className={readClass}>
            {result ? `PKR ${result.totalCostPkr}` : '—'}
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
