'use client';

import * as React from 'react';
import { formatGPAResult } from './calculation';
import {
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  LETTER_GRADES,
  MAX_COURSES,
  MIN_COURSES,
  SCALE_OPTIONS,
  type CustomScaleRow,
  type GradingScaleId,
  type LetterGrade,
  type MsGpaFieldErrors,
  type MsGpaInput,
  type MsGpaResult,
} from './types';
import { removeCourse, updateCourse } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';
const btnClass =
  'inline-flex h-9 items-center justify-center rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/40';

interface Props {
  input: MsGpaInput;
  errors: MsGpaFieldErrors;
  result: MsGpaResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<MsGpaInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function MiddleSchoolGpaForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  const [advancedOpen, setAdvancedOpen] = React.useState(false);
  const gradedCount = input.courses.filter((c) => c.grade.trim()).length;

  const updateCustomRow = (letter: LetterGrade, points: string) => {
    const next: CustomScaleRow[] = input.customScale.map((r) =>
      r.letter === letter ? { ...r, points } : r,
    );
    onEdit({ customScale: next });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          aria-expanded={advancedOpen}
          onClick={() => setAdvancedOpen((o) => !o)}
        >
          Advanced options
          <span className="text-xs font-normal text-muted-foreground">
            {advancedOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {advancedOpen ? (
          <div className="mt-3 space-y-3 border-t border-border/70 pt-3">
            <div>
              <label className={labelClass} htmlFor="ms-scale">
                Grading scale
              </label>
              <select
                id="ms-scale"
                className={selectClass}
                value={input.scale}
                onChange={(e) =>
                  onEdit({ scale: e.target.value as GradingScaleId })
                }
              >
                {SCALE_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.useWeighted}
                onChange={(e) => onEdit({ useWeighted: e.target.checked })}
              />
              Weighted GPA (use course credits)
            </label>

            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.showCumulative}
                onChange={(e) => onEdit({ showCumulative: e.target.checked })}
              />
              Calculate your cumulative GPA
            </label>

            {input.scale === 'custom' ? (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-accent">
                  Custom letter → points
                </h4>
                <FieldError message={errors.customScale} />
                <div className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
                  {input.customScale.map((row) => (
                    <div key={row.letter} className="flex items-center gap-1">
                      <span className="w-8 text-xs font-medium text-accent">
                        {row.letter}
                      </span>
                      <input
                        type="number"
                        step="any"
                        min={0}
                        className="h-9 w-full rounded-lg border border-border bg-white px-2 text-sm tabular-nums"
                        value={row.points}
                        onChange={(e) =>
                          updateCustomRow(row.letter, e.target.value)
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {input.showCumulative ? (
        <div className={`${sectionClass} space-y-3`}>
          <h3 className={headingClass}>Cumulative GPA</h3>
          <div>
            <label className={labelClass} htmlFor="ms-prev-gpa">
              Previous cumulative GPA
            </label>
            <input
              id="ms-prev-gpa"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.previousGpa}
              placeholder="e.g. 3.00"
              onChange={(e) => onEdit({ previousGpa: e.target.value })}
            />
            <FieldError message={errors.previousGpa} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ms-prev-cr">
              Previously completed credits
            </label>
            <input
              id="ms-prev-cr"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.previousCredits}
              placeholder="e.g. 20"
              onChange={(e) => onEdit({ previousCredits: e.target.value })}
            />
            <FieldError message={errors.previousCredits} />
          </div>
        </div>
      ) : null}

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Courses</h3>
        <p className="text-xs text-muted-foreground">
          You can enter up to {MAX_COURSES} courses. The next input field
          appears when you enter the course grade in the current field.
        </p>
        {input.courses.length >= MAX_COURSES ? (
          <p className="text-xs text-muted-foreground">
            Maximum of {MAX_COURSES} courses reached.
          </p>
        ) : null}

        {input.courses.map((course, index) => {
          const rowErr = errors.courses?.[course.id];
          return (
            <div
              key={course.id}
              className="space-y-2 rounded-lg border border-border/70 bg-white p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-muted-foreground">
                  #{index + 1} Course Grade
                </p>
                <button
                  type="button"
                  className={btnClass}
                  disabled={input.courses.length <= MIN_COURSES}
                  onClick={() =>
                    onEdit({
                      courses: removeCourse(input.courses, course.id),
                    })
                  }
                >
                  Remove
                </button>
              </div>
              <div
                className={`grid gap-2 ${input.useWeighted ? 'sm:grid-cols-2' : ''}`}
              >
                <div>
                  <label
                    className={labelClass}
                    htmlFor={`${course.id}-grade`}
                  >
                    Letter grade
                  </label>
                  <select
                    id={`${course.id}-grade`}
                    className={selectClass}
                    value={course.grade}
                    onChange={(e) =>
                      onEdit({
                        courses: updateCourse(input.courses, course.id, {
                          grade: e.target.value,
                        }),
                      })
                    }
                  >
                    <option value="">Select</option>
                    {LETTER_GRADES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  <FieldError message={rowErr?.grade} />
                </div>
                {input.useWeighted ? (
                  <div>
                    <label
                      className={labelClass}
                      htmlFor={`${course.id}-credits`}
                    >
                      Credits
                    </label>
                    <input
                      id={`${course.id}-credits`}
                      type="number"
                      min={0}
                      step="any"
                      className={inputClass}
                      value={course.credits}
                      placeholder="e.g. 1"
                      onChange={(e) =>
                        onEdit({
                          courses: updateCourse(input.courses, course.id, {
                            credits: e.target.value,
                          }),
                        })
                      }
                    />
                    <FieldError message={rowErr?.credits} />
                  </div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Your GPA</h3>
        {result ? (
          <div className="mt-3 space-y-3 text-sm text-accent">
            <p className="text-3xl font-semibold tabular-nums">
              {formatGPAResult(result.primaryGpa)}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                / {formatGPAResult(result.scaleMax)}
              </span>
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>Courses entered: {result.coursesUsed}</li>
              <li>
                Total grade points: {result.totalGradePoints.toFixed(2)}
              </li>
              <li>
                {result.showsWeighted ? 'Total credits' : 'Total courses'}:{' '}
                {result.totalCredits}
              </li>
              <li>
                Unweighted GPA: {formatGPAResult(result.unweightedGpa)} /{' '}
                {formatGPAResult(result.scaleMax)}
              </li>
              {result.weightedGpa != null ? (
                <li>
                  Weighted GPA: {formatGPAResult(result.weightedGpa)} /{' '}
                  {formatGPAResult(result.scaleMax)}
                </li>
              ) : null}
              {result.cumulativeGpa != null ? (
                <li>
                  Cumulative GPA: {formatGPAResult(result.cumulativeGpa)}
                </li>
              ) : null}
            </ul>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
            <pre className="whitespace-pre-wrap rounded-lg border border-border/60 bg-white/70 px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
              {result.breakdownText}
            </pre>
          </div>
        ) : (
          <div className="mt-2 space-y-1 text-xs text-muted-foreground">
            <p>You&apos;ve entered {gradedCount} courses.</p>
            <p>
              {incomplete
                ? EMPTY_RESULT_MESSAGE
                : 'Unable to calculate GPA.'}
            </p>
            {input.showCumulative && incomplete ? (
              <p>
                Please fill the course grades and cumulative fields for your
                cumulative GPA.
              </p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
