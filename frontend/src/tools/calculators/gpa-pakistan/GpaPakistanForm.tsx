'use client';

import { formatGPAResult } from './calculation';
import {
  GUIDANCE_NOTE,
  MAX_COURSES,
  MIN_COURSES,
  MODE_OPTIONS,
  PK_LETTER_GRADES,
  SCALE_OPTIONS,
  type PkGpaFieldErrors,
  type PkGpaInput,
  type PkGpaMode,
  type PkGpaResult,
  type PkLetterGrade,
  type PkScaleId,
  type UniversityScaleRow,
} from './types';
import {
  addCourse,
  clearCourse,
  removeCourse,
  updateCourse,
} from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';
const btnClass =
  'inline-flex h-9 items-center justify-center rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/40';

interface Props {
  input: PkGpaInput;
  errors: PkGpaFieldErrors;
  result: PkGpaResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<PkGpaInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function InfoTip({ text }: { text: string }) {
  return (
    <span
      className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-border text-[10px] text-muted-foreground"
      title={text}
    >
      i
    </span>
  );
}

export function GpaPakistanForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  const updateUniRow = (letter: PkLetterGrade, points: string) => {
    const next: UniversityScaleRow[] = input.universityScale.map((r) =>
      r.letter === letter ? { ...r, points } : r,
    );
    onEdit({ universityScale: next });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className={headingClass}>Grading scale</h3>
        <fieldset className="space-y-2">
          <legend className="sr-only">Grading scale</legend>
          {SCALE_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-1"
                name="pk-gpa-scale"
                checked={input.scale === opt.id}
                onChange={() => onEdit({ scale: opt.id as PkScaleId })}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </fieldset>
        <p className="mt-2 text-xs text-muted-foreground">
          Illustrative mappings — not official HEC standards. Confirm your
          university prospectus.
        </p>
      </div>

      {input.scale === 'university' ? (
        <div className={`${sectionClass} space-y-2`}>
          <h3 className={headingClass}>University grade points</h3>
          <FieldError message={errors.universityScale} />
          <div className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
            {input.universityScale.map((row) => (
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
                  onChange={(e) => updateUniRow(row.letter, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className={sectionClass}>
        <h3 className={headingClass}>Calculation mode</h3>
        <fieldset className="space-y-2">
          <legend className="sr-only">Calculation mode</legend>
          {MODE_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-1"
                name="pk-gpa-mode"
                checked={input.mode === opt.id}
                onChange={() => onEdit({ mode: opt.id as PkGpaMode })}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      {input.mode === 'cumulative' ? (
        <div className={`${sectionClass} space-y-3`}>
          <h3 className={headingClass}>CGPA inputs</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="pk-prev-cgpa">
                Previous CGPA
                <InfoTip text="Your cumulative GPA before the current semester." />
              </label>
              <input
                id="pk-prev-cgpa"
                type="number"
                step="any"
                min={0}
                className={inputClass}
                value={input.previousCgpa}
                placeholder="e.g. 3.20"
                onChange={(e) => onEdit({ previousCgpa: e.target.value })}
              />
              <FieldError message={errors.previousCgpa} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pk-prev-cr">
                Previous credit hours
              </label>
              <input
                id="pk-prev-cr"
                type="number"
                step="any"
                min={0}
                className={inputClass}
                value={input.previousCredits}
                placeholder="e.g. 60"
                onChange={(e) => onEdit({ previousCredits: e.target.value })}
              />
              <FieldError message={errors.previousCredits} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pk-sem-gpa">
                Current semester GPA
              </label>
              <input
                id="pk-sem-gpa"
                type="number"
                step="any"
                min={0}
                className={inputClass}
                value={input.semesterGpa}
                placeholder="e.g. 3.80"
                onChange={(e) => onEdit({ semesterGpa: e.target.value })}
              />
              <FieldError message={errors.semesterGpa} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pk-sem-cr">
                Current semester credits
              </label>
              <input
                id="pk-sem-cr"
                type="number"
                step="any"
                min={0}
                className={inputClass}
                value={input.semesterCredits}
                placeholder="e.g. 15"
                onChange={(e) => onEdit({ semesterCredits: e.target.value })}
              />
              <FieldError message={errors.semesterCredits} />
            </div>
          </div>
        </div>
      ) : (
        <div className={`${sectionClass} space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className={`${headingClass} mb-0`}>Courses</h3>
            <button
              type="button"
              className={btnClass}
              disabled={input.courses.length >= MAX_COURSES}
              onClick={() => onEdit({ courses: addCourse(input.courses) })}
            >
              Add course
            </button>
          </div>

          <div className="hidden grid-cols-2 gap-2 text-xs font-semibold text-muted-foreground sm:grid">
            <span>Course grade</span>
            <span>Credit hours</span>
          </div>

          {input.courses.map((course, index) => {
            const rowErr = errors.courses?.[course.id];
            return (
              <div
                key={course.id}
                className="space-y-2 rounded-lg border border-border/70 bg-white p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-muted-foreground">
                    Course {index + 1}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className={btnClass}
                      onClick={() =>
                        onEdit({
                          courses: clearCourse(input.courses, course.id),
                        })
                      }
                    >
                      Clear
                    </button>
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
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div>
                    <label
                      className={`${labelClass} sm:sr-only`}
                      htmlFor={`${course.id}-grade`}
                    >
                      Course grade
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
                      {PK_LETTER_GRADES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                    <FieldError message={rowErr?.grade} />
                  </div>
                  <div>
                    <label
                      className={`${labelClass} sm:sr-only`}
                      htmlFor={`${course.id}-credits`}
                    >
                      Credit hours
                    </label>
                    <input
                      id={`${course.id}-credits`}
                      type="number"
                      min={0}
                      step="any"
                      className={inputClass}
                      value={course.credits}
                      placeholder="e.g. 3"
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
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">GPA result</h3>
        {result ? (
          <div className="mt-3 space-y-3 text-sm text-accent">
            <p className="text-3xl font-semibold tabular-nums">
              {formatGPAResult(result.gpa)}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                / {formatGPAResult(result.scaleMax)}
              </span>
            </p>
            <input
              className={resultInputClass}
              readOnly
              value={`${formatGPAResult(result.gpa)} / ${formatGPAResult(result.scaleMax)}`}
            />
            <ul className="space-y-1 text-xs text-muted-foreground">
              {result.mode === 'cumulative' ? (
                <>
                  <li>
                    Previous CGPA: {formatGPAResult(result.previousCgpa ?? 0)}{' '}
                    × {result.previousCredits} credits
                  </li>
                  <li>
                    Semester GPA: {formatGPAResult(result.semesterGpa ?? 0)}
                  </li>
                  <li>
                    Updated CGPA: {formatGPAResult(result.gpa)}
                  </li>
                </>
              ) : (
                <>
                  <li>Total courses: {result.coursesUsed}</li>
                  <li>
                    Total credit hours: {result.totalCredits} · weighted
                    points: {formatGPAResult(result.totalQualityPoints)}
                  </li>
                </>
              )}
              <li>
                Proportional % estimate:{' '}
                {formatGPAResult(result.percentageEstimate)}% (GPA ÷ max ×
                100 — not an official conversion)
              </li>
            </ul>
            {result.breakdown.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[16rem] border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="py-1 pr-2 font-semibold">Grade</th>
                      <th className="py-1 pr-2 font-semibold">GP</th>
                      <th className="py-1 pr-2 font-semibold">Cr</th>
                      <th className="py-1 font-semibold">QP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.breakdown.map((row) => (
                      <tr key={row.id} className="border-b border-border/60">
                        <td className="py-1 pr-2">{row.gradeLabel}</td>
                        <td className="py-1 pr-2 tabular-nums">
                          {formatGPAResult(row.gradePoints)}
                        </td>
                        <td className="py-1 pr-2 tabular-nums">
                          {row.credits}
                        </td>
                        <td className="py-1 tabular-nums">
                          {formatGPAResult(row.qualityPoints)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            {incomplete
              ? input.mode === 'cumulative'
                ? 'Enter previous CGPA, credits, and current semester GPA with credits.'
                : 'Enter at least one course with grade and credit hours.'
              : 'Unable to calculate.'}
          </p>
        )}
      </div>
    </div>
  );
}
