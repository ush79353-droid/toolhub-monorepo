'use client';

import type {
  FertilizerFieldErrors,
  FertilizerInput,
  FertilizerResult,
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
  input: FertilizerInput;
  errors: FertilizerFieldErrors;
  result: FertilizerResult | null;
  onChange: (input: FertilizerInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function NumField({
  id,
  label,
  value,
  onChange,
  error,
  unit,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  unit: string;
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
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function FertilizerForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FertilizerInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Lawn area</p>
        <NumField
          id="fert-area"
          label="Lawn area"
          value={input.lawnAreaM2}
          onChange={(lawnAreaM2) => set({ lawnAreaM2 })}
          error={errors.lawnAreaM2}
          unit="m²"
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Fertilizer label</p>
        <p className="text-xs text-muted-foreground">
          Bag N-P-K percents (P and K are P₂O₅ and K₂O).
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <NumField
            id="fert-n"
            label="Nitrogen (N)"
            value={input.nLabelPct}
            onChange={(nLabelPct) => set({ nLabelPct })}
            error={errors.nLabelPct}
            unit="%"
          />
          <NumField
            id="fert-p"
            label="Phosphorus (P)"
            value={input.pLabelPct}
            onChange={(pLabelPct) => set({ pLabelPct })}
            error={errors.pLabelPct}
            unit="%"
          />
          <NumField
            id="fert-k"
            label="Potassium (K)"
            value={input.kLabelPct}
            onChange={(kLabelPct) => set({ kLabelPct })}
            error={errors.kLabelPct}
            unit="%"
          />
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Desired application rates
        </p>
        <p className="text-xs text-muted-foreground">
          Use recommended rates from soil tests and/or local grass experts.
        </p>
        <NumField
          id="fert-nrate"
          label="N rate"
          value={input.nRateKgHa}
          onChange={(nRateKgHa) => set({ nRateKgHa })}
          error={errors.nRateKgHa}
          unit="kg/ha"
        />
        <div>
          <p className={labelClass}>Phosphate (P₂O₅) rate</p>
          <div className={readClass}>
            {result ? `${result.appliedPRateKgHa} kg/ha` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Potash (K₂O) rate</p>
          <div className={readClass}>
            {result ? `${result.appliedKRateKgHa} kg/ha` : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Application instructions
        </p>
        <div>
          <p className={labelClass}>You need</p>
          <div className={readClass}>
            {result
              ? `${result.fertilizerWeightKg} kg fertilizer/lawn area`
              : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Fertilizer rate</p>
          <div className={readClass}>
            {result ? `${result.fertilizerRateKgHa} kg/ha` : '—'}
          </div>
        </div>
        <NumField
          id="fert-bag"
          label="Fertilizer bag weight"
          value={input.bagWeightKg}
          onChange={(bagWeightKg) => set({ bagWeightKg })}
          error={errors.bagWeightKg}
          unit="kg"
        />
        <div>
          <p className={labelClass}>Number of bags</p>
          <div className={readClass}>
            {result?.bagCount != null ? String(result.bagCount) : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <div className="rounded-xl border border-border bg-white p-3 text-sm text-muted-foreground sm:p-4">
          <p className="font-medium text-accent">{result.interpretation}</p>
          <p className="mt-2 text-xs">{result.disclaimer}</p>
        </div>
      ) : null}
    </div>
  );
}
