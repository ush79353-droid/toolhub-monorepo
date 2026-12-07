'use client';

import {
  GUIDANCE_NOTE,
  type SemitoneFieldErrors,
  type SemitoneInput,
  type SemitoneResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: SemitoneInput;
  errors: SemitoneFieldErrors;
  result: SemitoneResult | null;
  onChange: (next: SemitoneInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function SemitoneForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<SemitoneInput>) => {
    onChange({ ...input, ...partial });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="st-f1">
            Frequency 1 (f₁)
          </label>
          <div className="grid grid-cols-[1fr_4.5rem] gap-2">
            <input
              id="st-f1"
              className={inputClass}
              inputMode="decimal"
              value={input.frequency1}
              onChange={(e) => patch({ frequency1: e.target.value })}
              placeholder="e.g. 432"
              aria-invalid={Boolean(errors.frequency1)}
            />
            <div className="flex h-11 items-center justify-center rounded-lg border border-border bg-muted/40 text-sm text-muted-foreground">
              Hz
            </div>
          </div>
          <FieldError message={errors.frequency1} />
        </div>

        <div>
          <label className={labelClass} htmlFor="st-f2">
            Frequency 2 (f₂)
          </label>
          <div className="grid grid-cols-[1fr_4.5rem] gap-2">
            <input
              id="st-f2"
              className={inputClass}
              inputMode="decimal"
              value={input.frequency2}
              onChange={(e) => patch({ frequency2: e.target.value })}
              placeholder="e.g. 440"
              aria-invalid={Boolean(errors.frequency2)}
            />
            <div className="flex h-11 items-center justify-center rounded-lg border border-border bg-muted/40 text-sm text-muted-foreground">
              Hz
            </div>
          </div>
          <FieldError message={errors.frequency2} />
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Semitones between frequencies (n)
          </p>
          {result ? (
            <p className="mt-1 font-mono text-xl font-semibold text-accent">
              {result.semitonesLabel}
            </p>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">—</p>
          )}
        </div>
        <div className="border-t border-primary/15 pt-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Cents between frequencies
          </p>
          {result ? (
            <p className="mt-1 font-mono text-xl font-semibold text-accent">
              {result.centsLabel}
            </p>
          ) : (
            <p className="mt-1 text-sm text-muted-foreground">—</p>
          )}
        </div>
        {result ? (
          <p className="text-sm text-muted-foreground">{result.interpretation}</p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter both frequencies to calculate the signed interval.
          </p>
        )}
      </div>
    </div>
  );
}
