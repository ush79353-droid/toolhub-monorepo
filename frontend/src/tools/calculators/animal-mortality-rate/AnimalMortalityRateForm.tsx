'use client';

import type {
  AnimalMortalityRateFieldErrors,
  AnimalMortalityRateInput,
  AnimalMortalityRateResult,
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
  input: AnimalMortalityRateInput;
  errors: AnimalMortalityRateFieldErrors;
  result: AnimalMortalityRateResult | null;
  onChange: (input: AnimalMortalityRateInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function CountField({
  id,
  label,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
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
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function AnimalMortalityRateForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AnimalMortalityRateInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Mortality rate</p>
        <CountField
          id="amr-opening"
          label="Opening stock"
          value={input.openingStock}
          error={errors.openingStock}
          onChange={(openingStock) => set({ openingStock })}
        />
        <CountField
          id="amr-newborns"
          label="Number of newborns"
          value={input.newborns}
          error={errors.newborns}
          onChange={(newborns) => set({ newborns })}
        />
        <div>
          <p className={labelClass}>Available stock</p>
          <div className={readClass}>
            {result ? result.availableStock : '—'}
          </div>
        </div>
        <CountField
          id="amr-sold"
          label="Number of animals sold"
          value={input.animalsSold}
          error={errors.animalsSold}
          onChange={(animalsSold) => set({ animalsSold })}
        />
        <CountField
          id="amr-closing"
          label="Closing stock"
          value={input.closingStock}
          error={errors.closingStock}
          onChange={(closingStock) => set({ closingStock })}
        />
        <div>
          <p className={labelClass}>Number of deaths</p>
          <div className={readClass}>{result ? result.deaths : '—'}</div>
        </div>
        <div>
          <p className={labelClass}>Mortality rate</p>
          <div className={readClass}>
            {result ? `${result.mortalityRatePercent.toFixed(4)} %` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Cumulative mortality</p>
          <div className={readClass}>
            {result?.cumulativeMortality != null
              ? result.cumulativeMortality.toFixed(6)
              : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Disease mortality rate
        </p>
        <CountField
          id="amr-cases"
          label="Number of disease cases"
          value={input.diseaseCases}
          error={errors.diseaseCases}
          onChange={(diseaseCases) => set({ diseaseCases })}
        />
        <CountField
          id="amr-ddeaths"
          label="Number of deaths from disease"
          value={input.diseaseDeaths}
          error={errors.diseaseDeaths}
          onChange={(diseaseDeaths) => set({ diseaseDeaths })}
        />
        <div>
          <p className={labelClass}>Case mortality</p>
          <div className={readClass}>
            {result?.caseMortalityPercent != null
              ? `${result.caseMortalityPercent.toFixed(4)} %`
              : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
