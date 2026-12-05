'use client';

import {
  GRADE_OPTIONS,
  GUIDANCE_NOTE,
  buildYearOptions,
  type GradeId,
  type WhatGradeWasIInYearFieldErrors,
  type WhatGradeWasIInYearInput,
  type WhatGradeWasIInYearResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-3 text-sm text-accent';

interface Props {
  input: WhatGradeWasIInYearInput;
  errors: WhatGradeWasIInYearFieldErrors;
  result: WhatGradeWasIInYearResult | null;
  onChange: (next: WhatGradeWasIInYearInput) => void;
  nowYear?: number;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function WhatGradeWasIInYearForm({
  input,
  errors,
  result,
  onChange,
  nowYear = new Date().getFullYear(),
}: Props) {
  const years = buildYearOptions(nowYear);
  const set = (patch: Partial<WhatGradeWasIInYearInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="wgy-start-grade">
          Starting grade
        </label>
        <select
          id="wgy-start-grade"
          className={selectClass}
          value={input.startingGradeId}
          onChange={(e) =>
            set({ startingGradeId: e.target.value as GradeId })
          }
          aria-invalid={Boolean(errors.startingGradeId)}
        >
          {GRADE_OPTIONS.map((g) => (
            <option key={g.id} value={g.id}>
              {g.label}
            </option>
          ))}
        </select>
        <FieldError message={errors.startingGradeId} />
      </div>

      <div>
        <label className={labelClass} htmlFor="wgy-start-year">
          School year beginning
        </label>
        <select
          id="wgy-start-year"
          className={selectClass}
          value={input.schoolYearBeginning}
          onChange={(e) => set({ schoolYearBeginning: e.target.value })}
          aria-invalid={Boolean(errors.schoolYearBeginning)}
        >
          {years.map((y) => (
            <option key={y} value={String(y)}>
              {y}
            </option>
          ))}
        </select>
        <FieldError message={errors.schoolYearBeginning} />
      </div>

      <div>
        <label className={labelClass} htmlFor="wgy-interest">
          Year of interest
        </label>
        <select
          id="wgy-interest"
          className={selectClass}
          value={input.yearOfInterest}
          onChange={(e) => set({ yearOfInterest: e.target.value })}
          aria-invalid={Boolean(errors.yearOfInterest)}
        >
          <option value="">Select</option>
          {years.map((y) => (
            <option key={`i-${y}`} value={String(y)}>
              {y}
            </option>
          ))}
        </select>
        <FieldError message={errors.yearOfInterest} />
      </div>

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      <div aria-live="polite" aria-atomic="true">
        {result ? (
          <div className={outputClass}>
            <p className="text-xs text-muted-foreground">Result</p>
            <p className="mt-1 text-lg font-semibold text-primary">
              {result.primaryLabel}
            </p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {result.detailLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Select a year of interest to see which grade you were in.
          </p>
        )}
      </div>
    </div>
  );
}
