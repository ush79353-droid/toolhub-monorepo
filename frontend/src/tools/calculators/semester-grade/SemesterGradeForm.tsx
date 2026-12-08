'use client';

import Link from 'next/link';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { formatSemesterGrade } from './calculation';
import {
  BUILDER_CALLOUT,
  EMPTY_REQUIRED_MESSAGE,
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  MODE_OPTIONS,
  type SemesterGradeFieldErrors,
  type SemesterGradeInput,
  type SemesterGradeMode,
  type SemesterGradeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';
const suffixWrap = 'relative';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground';
const calloutClass =
  'rounded-xl border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs text-sky-950';

interface Props {
  input: SemesterGradeInput;
  errors: SemesterGradeFieldErrors;
  result: SemesterGradeResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<SemesterGradeInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function PercentField({
  id,
  label,
  tip,
  value,
  placeholder,
  error,
  onChange,
}: {
  id: string;
  label: string;
  tip: string;
  value: string;
  placeholder: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
        <InfoTooltip content={tip} />
      </label>
      <div className={suffixWrap}>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className={`${inputClass} pr-8`}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className={suffixClass}>%</span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function statusLabel(status: SemesterGradeResult['targetStatus']): string {
  if (status === 'achievable') return 'Achievable';
  if (status === 'unachievable') return 'Not achievable with final alone';
  if (status === 'already-secured') return 'Target already secured';
  return '';
}

export function SemesterGradeForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      <div className={calloutClass}>
        {BUILDER_CALLOUT}{' '}
        <Link
          href="/tools/grade-calculator"
          className="font-medium text-primary underline-offset-2 hover:underline"
        >
          Grab the editable calculator here!
        </Link>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div>
        <p className={labelClass}>Mode</p>
        <div className="flex flex-wrap gap-2">
          {MODE_OPTIONS.map((opt) => {
            const active = input.mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                className={`h-9 rounded-lg border px-3 text-xs font-medium ${
                  active
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-white text-accent hover:bg-muted/40'
                }`}
                aria-pressed={active}
                onClick={() =>
                  onEdit({ mode: opt.id as SemesterGradeMode })
                }
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>First quarter</h3>
        <PercentField
          id="sg-q1-grade"
          label="Grade"
          tip="Your first-quarter (or first marking period) percentage grade."
          value={input.q1Grade}
          placeholder="e.g. 85"
          error={errors.q1Grade}
          onChange={(v) => onEdit({ q1Grade: v })}
        />
        <PercentField
          id="sg-q1-weight"
          label="Weight"
          tip="Syllabus weight for the first quarter as a percent of the semester."
          value={input.q1Weight}
          placeholder="e.g. 40"
          error={errors.q1Weight}
          onChange={(v) => onEdit({ q1Weight: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Second quarter</h3>
        <PercentField
          id="sg-q2-grade"
          label="Grade"
          tip="Your second-quarter (or second marking period) percentage grade."
          value={input.q2Grade}
          placeholder="e.g. 90"
          error={errors.q2Grade}
          onChange={(v) => onEdit({ q2Grade: v })}
        />
        <PercentField
          id="sg-q2-weight"
          label="Weight"
          tip="Syllabus weight for the second quarter as a percent of the semester."
          value={input.q2Weight}
          placeholder="e.g. 40"
          error={errors.q2Weight}
          onChange={(v) => onEdit({ q2Weight: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Final exam</h3>
        {input.mode === 'semester' ? (
          <PercentField
            id="sg-final-grade"
            label="Grade"
            tip="Your final examination percentage grade."
            value={input.finalGrade}
            placeholder="e.g. 80"
            error={errors.finalGrade}
            onChange={(v) => onEdit({ finalGrade: v })}
          />
        ) : (
          <p className="text-xs text-muted-foreground">
            Final exam grade is unknown — we will solve for the score you need.
          </p>
        )}
        <PercentField
          id="sg-final-weight"
          label="Weight"
          tip="Syllabus weight for the final exam as a percent of the semester."
          value={input.finalWeight}
          placeholder="e.g. 20"
          error={errors.finalWeight}
          onChange={(v) => onEdit({ finalWeight: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Semester grade</h3>
        {input.mode === 'required-final' ? (
          <PercentField
            id="sg-desired"
            label="Desired grade"
            tip="The semester percentage you want to reach."
            value={input.desiredSemester}
            placeholder="e.g. 90"
            error={errors.desiredSemester}
            onChange={(v) => onEdit({ desiredSemester: v })}
          />
        ) : (
          <div>
            <label className={labelClass} htmlFor="sg-semester-out">
              Grade
            </label>
            <div className={suffixWrap}>
              <input
                id="sg-semester-out"
                className={`${inputClass} bg-muted/30 pr-8`}
                readOnly
                value={
                  result?.semesterGrade != null
                    ? formatSemesterGrade(result.semesterGrade)
                    : ''
                }
                placeholder="—"
                aria-live="polite"
              />
              <span className={suffixClass}>%</span>
            </div>
          </div>
        )}
      </div>

      <div className={outClass}>
        <h3 className={headingClass}>
          {input.mode === 'semester'
            ? 'Your Semester Grade'
            : 'Required Final Exam'}
        </h3>
        {result ? (
          <div className="space-y-3 text-sm text-accent">
            <p className="text-3xl font-semibold tabular-nums">
              {input.mode === 'semester'
                ? `${formatSemesterGrade(result.semesterGrade ?? NaN)}%`
                : `${formatSemesterGrade(result.requiredFinal ?? NaN)}%`}
            </p>
            {result.letterGrade && input.mode === 'semester' ? (
              <p className="text-sm font-medium">
                Letter (illustrative): {result.letterGrade}
              </p>
            ) : null}
            {result.targetStatus !== 'n/a' ? (
              <p className="text-xs font-medium text-muted-foreground">
                {statusLabel(result.targetStatus)}
              </p>
            ) : null}
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>
                First quarter: {formatSemesterGrade(result.q1Grade)}% ×{' '}
                {formatSemesterGrade(result.q1Weight)}% →{' '}
                {formatSemesterGrade(result.q1Contribution)}
              </li>
              <li>
                Second quarter: {formatSemesterGrade(result.q2Grade)}% ×{' '}
                {formatSemesterGrade(result.q2Weight)}% →{' '}
                {formatSemesterGrade(result.q2Contribution)}
              </li>
              {result.finalGrade != null && result.finalContribution != null ? (
                <li>
                  Final exam: {formatSemesterGrade(result.finalGrade)}% ×{' '}
                  {formatSemesterGrade(result.finalWeight)}% →{' '}
                  {formatSemesterGrade(result.finalContribution)}
                </li>
              ) : (
                <li>
                  Final exam weight: {formatSemesterGrade(result.finalWeight)}%
                </li>
              )}
            </ul>
            <p className="text-xs text-muted-foreground">
              {result.interpretation}
            </p>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
            <pre className="whitespace-pre-wrap rounded-lg border border-border/60 bg-white/70 px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
              {result.breakdownText}
            </pre>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            {incomplete
              ? input.mode === 'semester'
                ? EMPTY_RESULT_MESSAGE
                : EMPTY_REQUIRED_MESSAGE
              : 'Unable to calculate.'}
          </p>
        )}
      </div>
    </div>
  );
}
