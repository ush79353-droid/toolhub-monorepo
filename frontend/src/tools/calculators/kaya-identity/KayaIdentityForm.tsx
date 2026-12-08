'use client';

import type {
  KayaIdentityFieldErrors,
  KayaIdentityInput,
  KayaIdentityResult,
} from './types';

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
  input: KayaIdentityInput;
  errors: KayaIdentityFieldErrors;
  result: KayaIdentityResult | null;
  onChange: (input: KayaIdentityInput) => void;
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
  onChange,
}: {
  id: string;
  label: string;
  value: string;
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
        />
      </div>
    </div>
  );
}

export function KayaIdentityForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<KayaIdentityInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <Num
          id="kaya-pop"
          label="Population"
          value={input.population}
          onChange={(v) => set({ population: v })}
        />
        <Num
          id="kaya-gdp"
          label="GDP per capita"
          value={input.gdpPerCapita}
          onChange={(v) => set({ gdpPerCapita: v })}
        />
        <Num
          id="kaya-ei"
          label="Energy intensity of GDP"
          value={input.energyIntensity}
          onChange={(v) => set({ energyIntensity: v })}
        />
        <Num
          id="kaya-cf"
          label="Energy carbon footprint"
          value={input.carbonFootprint}
          onChange={(v) => set({ carbonFootprint: v })}
        />
      </div>
      {result ? (
        <div className={sectionClass}>
          <div>
            <p className={labelClass}>Impact (CO₂ emissions)</p>
            <div className={readClass}>
              {result.impactCo2.toLocaleString()}
            </div>
          </div>
          <p className="text-sm text-accent">{result.interpretation}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : null}
      <FieldError message={errors.form} />
    </div>
  );
}
