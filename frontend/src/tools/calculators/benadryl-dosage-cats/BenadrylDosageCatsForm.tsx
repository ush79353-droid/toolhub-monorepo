'use client';

import type {
  BenadrylDosageCatsFieldErrors,
  BenadrylDosageCatsInput,
  BenadrylDosageCatsResult,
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
  input: BenadrylDosageCatsInput;
  errors: BenadrylDosageCatsFieldErrors;
  result: BenadrylDosageCatsResult | null;
  onChange: (input: BenadrylDosageCatsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function BenadrylDosageCatsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p
        className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950"
        role="note"
      >
        Veterinary guidance required. Never dose from this tool alone. Use plain
        diphenhydramine only — avoid gel capsules, xylitol, alcohol, and
        multi-symptom cold products.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="bdc-weight">
            Your cat&apos;s weight
          </label>
          <div className={shellClass}>
            <input
              id="bdc-weight"
              className={inputClass}
              inputMode="decimal"
              value={input.weightKg}
              onChange={(e) => onChange({ weightKg: e.target.value })}
              aria-invalid={Boolean(errors.weightKg)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              kg
            </span>
          </div>
          <FieldError message={errors.weightKg} />
        </div>

        <div>
          <p className={labelClass}>Benadryl dosage</p>
          <div className={readClass}>
            {result ? `${result.doseMg.toFixed(2)} mg` : '—'}
          </div>
        </div>

        <div>
          <p className={labelClass}>Liquid (12.4 mg / 5 mL)</p>
          <div className={readClass}>
            {result ? `${result.liquidMl.toFixed(2)} mL` : '—'}
          </div>
        </div>

        <div>
          <p className={labelClass}>Tablets of 25 mg</p>
          <div className={readClass}>
            {result ? `${result.tablets25mg.toFixed(2)}` : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Fractional tablets are not automatically safe to split.
            </p>
          ) : null}
        </div>

        <div>
          <p className={labelClass}>Chewable tablets of 12.5 mg</p>
          <div className={readClass}>
            {result ? `${result.chewables12_5mg.toFixed(2)}` : '—'}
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
