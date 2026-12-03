'use client';

import type { ReactNode } from 'react';
import {
  METHOD_OPTIONS,
  type KoreanAgeFieldErrors,
  type KoreanAgeInput,
  type KoreanAgeMethod,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const readonlyClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-semibold tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

interface Props {
  input: KoreanAgeInput;
  errors: KoreanAgeFieldErrors;
  koreanAgeDisplay: string;
  onChange: (next: KoreanAgeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

export function KoreanAgeForm({
  input,
  errors,
  koreanAgeDisplay,
  onChange,
}: Props) {
  const set = (patch: Partial<KoreanAgeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Traditional Korean age uses calendar years (year − birth year + 1) or
        international age + 1. Labeled as traditional Korean age—not legal age
        after South Korea’s June 2023 change.
      </p>

      <Section
        title="Calculate using"
        open={input.methodOpen}
        onToggle={() => set({ methodOpen: !input.methodOpen })}
      >
        <fieldset className="space-y-2">
          <legend className="sr-only">Calculation method</legend>
          {METHOD_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="size-4 border-border"
                name="korean-age-method"
                value={opt.value}
                checked={input.method === opt.value}
                onChange={() =>
                  set({ method: opt.value as KoreanAgeMethod })
                }
              />
              {opt.label}
            </label>
          ))}
        </fieldset>
      </Section>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="mb-3 text-sm font-semibold text-accent">
          Calculate your Korean age
        </p>

        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="ka-current-year">
              Current year
            </label>
            <input
              id="ka-current-year"
              className={inputClass}
              inputMode="numeric"
              value={input.currentYear}
              onChange={(e) => set({ currentYear: e.target.value })}
              aria-invalid={Boolean(errors.currentYear)}
            />
            <FieldError message={errors.currentYear} />
          </div>

          {input.method === 'birth-year' ? (
            <div>
              <label className={labelClass} htmlFor="ka-birth-year">
                Year of birth
              </label>
              <input
                id="ka-birth-year"
                className={inputClass}
                inputMode="numeric"
                value={input.birthYear}
                onChange={(e) => set({ birthYear: e.target.value })}
                aria-invalid={Boolean(errors.birthYear)}
              />
              <FieldError message={errors.birthYear} />
            </div>
          ) : (
            <div>
              <label className={labelClass} htmlFor="ka-current-age">
                Current age
              </label>
              <input
                id="ka-current-age"
                className={inputClass}
                inputMode="numeric"
                value={input.currentAge}
                onChange={(e) => set({ currentAge: e.target.value })}
                aria-invalid={Boolean(errors.currentAge)}
              />
              <FieldError message={errors.currentAge} />
            </div>
          )}

          <div>
            <label className={labelClass} htmlFor="ka-result">
              Traditional Korean age
            </label>
            <input
              id="ka-result"
              className={readonlyClass}
              value={koreanAgeDisplay}
              readOnly
              aria-readonly="true"
              aria-live="polite"
              tabIndex={0}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
