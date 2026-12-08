'use client';

import {
  GUIDANCE_NOTE,
  STARTING_GRADES,
  generateSchoolYearOptions,
  type GraduationYearFieldErrors,
  type GraduationYearInput,
  type GraduationYearResult,
  type StartingGradeId,
} from './types';
import { isStartingGradeId } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';
const calloutClass =
  'rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

interface Props {
  input: GraduationYearInput;
  errors: GraduationYearFieldErrors;
  result: GraduationYearResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<GraduationYearInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const YEAR_OPTIONS = generateSchoolYearOptions();

export function GraduationYearForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="gy-grade">
            Starting grade
          </label>
          <select
            id="gy-grade"
            className={selectClass}
            value={input.startingGrade}
            onChange={(e) => {
              const v = e.target.value;
              if (isStartingGradeId(v)) {
                onEdit({ startingGrade: v as StartingGradeId });
              }
            }}
          >
            {STARTING_GRADES.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.startingGrade} />
        </div>

        <div>
          <label className={labelClass} htmlFor="gy-year">
            School year begins
          </label>
          <select
            id="gy-year"
            className={selectClass}
            value={input.schoolYearBegins}
            onChange={(e) => onEdit({ schoolYearBegins: e.target.value })}
          >
            <option value="">Select year</option>
            {YEAR_OPTIONS.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
          <FieldError message={errors.schoolYearBegins} />
        </div>
      </div>

      <div className={outClass}>
        <h3 className={headingClass}>Estimated graduation year</h3>
        {result ? (
          <div className="space-y-3">
            <p className="text-4xl font-semibold tabular-nums text-accent">
              {result.graduationYear}
            </p>
            <p className="text-sm text-accent">{result.explanation}</p>
            <div className={calloutClass}>
              <p className="text-lg font-semibold">{result.graduatingClass}!</p>
              <ul className="mt-2 space-y-1 text-xs">
                <li>Starting grade: {result.startingGradeLabel}</li>
                <li>School year begins: {result.schoolYearBegins}</li>
                <li>Estimated graduation year: {result.graduationYear}</li>
                {result.yearsUntilGraduation != null ? (
                  <li>
                    Years until graduation (from{' '}
                    {new Date().getFullYear()}):{' '}
                    {result.yearsUntilGraduation}
                  </li>
                ) : null}
              </ul>
              <p className="mt-2 text-xs">
                Formula: start year + (13 − grade index). Kindergarten = 0 …
                12th grade = 12.
              </p>
            </div>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            {incomplete
              ? 'Select a starting grade and school year to estimate graduation.'
              : 'Unable to calculate.'}
          </p>
        )}
      </div>
    </div>
  );
}
