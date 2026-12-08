'use client';

import type {
  TramadolForDogsFieldErrors,
  TramadolForDogsInput,
  TramadolForDogsResult,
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
  input: TramadolForDogsInput;
  errors: TramadolForDogsFieldErrors;
  result: TramadolForDogsResult | null;
  onChange: (input: TramadolForDogsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function TramadolForDogsForm({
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
        Tramadol is prescription-only. These figures are educational Omni
        teaching rates (≈2–5 mg/kg; ceiling ≈10 mg/kg/day) — a veterinarian must
        direct use. Do not self-medicate.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="tram-dog-wt">
            Dog&apos;s weight
          </label>
          <div className={shellClass}>
            <input
              id="tram-dog-wt"
              className={inputClass}
              inputMode="decimal"
              value={input.weightKg}
              onChange={(e) => onChange({ weightKg: e.target.value })}
              aria-invalid={Boolean(errors.weightKg)}
              autoComplete="off"
              placeholder="Enter weight to see dose"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              kg
            </span>
          </div>
          <FieldError message={errors.weightKg} />
        </div>
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Dose — lower limit</p>
          <div className={readClass}>
            {result ? `${result.minimumDoseMg.toFixed(2)} mg` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Dose — upper limit</p>
          <div className={readClass}>
            {result ? `${result.maximumDoseMg.toFixed(2)} mg` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Maximum dose allowed (per day)</p>
          <div className={readClass}>
            {result ? `${result.maximumDoseAllowedMg.toFixed(2)} mg` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>≈ 25 mg tablets at lower limit</p>
          <div className={readClass}>
            {result ? result.minimumDoseTablets25mg.toFixed(2) : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        ) : (
          <p className="text-xs text-muted-foreground">
            Fill in the dog&apos;s weight to see the recommended tramadol dose
            range.
          </p>
        )}
      </div>
    </div>
  );
}
