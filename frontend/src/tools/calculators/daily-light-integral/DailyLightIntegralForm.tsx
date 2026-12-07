'use client';

import type {
  DailyLightIntegralFieldErrors,
  DailyLightIntegralInput,
  DailyLightIntegralResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: DailyLightIntegralInput;
  errors: DailyLightIntegralFieldErrors;
  result: DailyLightIntegralResult | null;
  onChange: (input: DailyLightIntegralInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Field({
  id,
  label,
  value,
  error,
  suffix,
  solved,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  suffix: string;
  solved?: string | null;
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
          autoComplete="off"
          placeholder={solved ?? undefined}
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {suffix}
        </span>
      </div>
      {value.trim() === '' && solved ? (
        <p className="mt-1 text-xs text-muted-foreground">Solved: {solved}</p>
      ) : null}
      <FieldError message={error} />
    </div>
  );
}

export function DailyLightIntegralForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DailyLightIntegralInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter any two values — the third is solved. DLI = PPFD × hours × 3600 /
        1,000,000.
      </p>
      <div className={sectionClass}>
        <Field
          id="dli-h"
          label="Light hours per day"
          value={input.lightHours}
          error={errors.lightHours}
          suffix="hours"
          onChange={(lightHours) => set({ lightHours })}
          solved={
            input.lightHours.trim() === '' && result
              ? String(result.lightHours)
              : null
          }
        />
        <Field
          id="dli-ppfd"
          label="Photon flux density (PPFD)"
          value={input.ppfd}
          error={errors.ppfd}
          suffix="µmol/s·m²"
          onChange={(ppfd) => set({ ppfd })}
          solved={
            input.ppfd.trim() === '' && result ? String(result.ppfd) : null
          }
        />
        <Field
          id="dli-dli"
          label="Daily light integral (DLI)"
          value={input.dli}
          error={errors.dli}
          suffix="mol/m²/day"
          onChange={(dli) => set({ dli })}
          solved={
            input.dli.trim() === '' && result ? String(result.dli) : null
          }
        />
      </div>
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
