'use client';

import type {
  HowBigWillMyCatGetFieldErrors,
  HowBigWillMyCatGetInput,
  HowBigWillMyCatGetResult,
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
  input: HowBigWillMyCatGetInput;
  errors: HowBigWillMyCatGetFieldErrors;
  result: HowBigWillMyCatGetResult | null;
  onChange: (input: HowBigWillMyCatGetInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function HowBigWillMyCatGetForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<HowBigWillMyCatGetInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="hbc-age">
            Kitten&apos;s age
          </label>
          <div className={shellClass}>
            <input
              id="hbc-age"
              className={inputClass}
              inputMode="decimal"
              value={input.ageWeeks}
              onChange={(e) => set({ ageWeeks: e.target.value })}
              aria-invalid={Boolean(errors.ageWeeks)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              weeks
            </span>
          </div>
          <FieldError message={errors.ageWeeks} />
        </div>
        <div>
          <label className={labelClass} htmlFor="hbc-w">
            Weight
          </label>
          <div className={shellClass}>
            <input
              id="hbc-w"
              className={inputClass}
              inputMode="decimal"
              value={input.weightKg}
              onChange={(e) => set({ weightKg: e.target.value })}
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
          <p className={labelClass}>Final size</p>
          <div className={readClass}>
            {result ? `${result.finalSizeKg} kg` : '—'}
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
