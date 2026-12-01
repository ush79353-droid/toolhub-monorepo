'use client';

import Link from 'next/link';
import type {
  Sepsis3FieldErrors,
  Sepsis3Input,
  Sepsis3Result,
  TriState,
  YesNo,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultBox =
  'rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-3 text-sm text-accent';

interface FormProps {
  input: Sepsis3Input;
  errors: Sepsis3FieldErrors;
  result: Sepsis3Result | null;
  onChange: (input: Sepsis3Input) => void;
}

export function Sepsis3Form({ input, result, onChange }: FormProps) {
  const set = (patch: Partial<Sepsis3Input>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        You can assess qSOFA and SOFA using our{' '}
        <Link
          href="/tools/qsofa-score-calculator"
          className="font-medium text-primary underline-offset-2 hover:underline"
        >
          qSOFA
        </Link>{' '}
        and{' '}
        <Link
          href="/tools/sofa-score-calculator"
          className="font-medium text-primary underline-offset-2 hover:underline"
        >
          SOFA
        </Link>{' '}
        score calculators. Educational Sepsis-3 screen for suspected infection.
      </p>

      <section className={sectionClass} aria-label="Sepsis-3 criteria">
        <fieldset>
          <legend className={labelClass}>qSOFA score</legend>
          <div className="flex flex-col gap-2">
            {(
              [
                ['low', '< 2 points'],
                ['high', '2 or more points'],
              ] as const
            ).map(([v, lab]) => (
              <label key={v} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="sep-qsofa"
                  checked={input.qsofa === v}
                  onChange={() => set({ qsofa: v as TriState })}
                />
                {lab}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={labelClass}>SOFA score</legend>
          <div className="flex flex-col gap-2">
            {(
              [
                ['low', '< 2 points'],
                ['high', '2 or more points'],
              ] as const
            ).map(([v, lab]) => (
              <label key={v} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="sep-sofa"
                  checked={input.sofa === v}
                  onChange={() => set({ sofa: v as TriState })}
                />
                {lab}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={labelClass}>
            Vasopressors required to maintain MAP ≥65 mmHg?
          </legend>
          <div className="flex flex-col gap-2">
            {(
              [
                ['no', 'No'],
                ['yes', 'Yes'],
              ] as const
            ).map(([v, lab]) => (
              <label key={v} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="sep-vaso"
                  checked={input.vasopressors === v}
                  onChange={() => set({ vasopressors: v as YesNo })}
                />
                {lab}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={labelClass}>Serum lactate level</legend>
          <div className="flex flex-col gap-2">
            {(
              [
                ['low', '≤2 mmol/L'],
                ['high', '>2 mmol/L'],
              ] as const
            ).map(([v, lab]) => (
              <label key={v} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="sep-lac"
                  checked={input.lactate === v}
                  onChange={() => set({ lactate: v as TriState })}
                />
                {lab}
              </label>
            ))}
          </div>
        </fieldset>

        <div className={resultBox} aria-live="polite">
          {result ? (
            <>
              <p className="font-medium">{result.headline}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {result.detail}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {result.disclaimer}
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">
              Answer all four criteria for an educational Sepsis-3 reading.
            </p>
          )}
        </div>
      </section>
    </form>
  );
}
