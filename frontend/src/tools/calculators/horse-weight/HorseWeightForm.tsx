'use client';

import type {
  HorseType,
  HorseWeightFieldErrors,
  HorseWeightInput,
  HorseWeightResult,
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
const radioRowClass = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: HorseWeightInput;
  errors: HorseWeightFieldErrors;
  result: HorseWeightResult | null;
  onChange: (input: HorseWeightInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function CmField({
  id,
  label,
  value,
  onChange,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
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
          cm
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function HorseWeightForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<HorseWeightInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Type</p>
        <div className={radioRowClass} role="radiogroup">
          {(
            [
              ['arabian', 'Arabian'],
              ['pony', 'Pony'],
              ['stock', 'Stock horse'],
            ] as const
          ).map(([v, label]) => (
            <label key={v} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="hw-type"
                checked={input.horseType === v}
                onChange={() => set({ horseType: v as HorseType })}
              />
              {label}
            </label>
          ))}
        </div>
        <CmField
          id="hw-a"
          label="Height (A)"
          value={input.heightCm}
          onChange={(heightCm) => set({ heightCm })}
          error={errors.heightCm}
        />
        <CmField
          id="hw-b"
          label="Neck circumference (B)"
          value={input.neckCm}
          onChange={(neckCm) => set({ neckCm })}
          error={errors.neckCm}
        />
        <CmField
          id="hw-c"
          label="Girth circumference (C)"
          value={input.girthCm}
          onChange={(girthCm) => set({ girthCm })}
          error={errors.girthCm}
        />
        <CmField
          id="hw-d"
          label="Body length (D)"
          value={input.lengthCm}
          onChange={(lengthCm) => set({ lengthCm })}
          error={errors.lengthCm}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Results</p>
        <div>
          <p className={labelClass}>Actual weight</p>
          <div className={readClass}>
            {result ? `${result.actualWeightKg} kg` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Ideal weight</p>
          <div className={readClass}>
            {result ? `${result.idealWeightKg} kg` : '—'}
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
