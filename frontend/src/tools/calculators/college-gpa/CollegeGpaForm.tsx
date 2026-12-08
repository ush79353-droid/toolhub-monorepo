'use client';

import { convertGradeToPoints, formatGPAResult } from './calculation';
import {
  GUIDANCE_NOTE,
  LETTER_GRADES,
  MAX_COURSES,
  MIN_COURSES,
  SCALE_OPTIONS,
  type CollegeGpaFieldErrors,
  type CollegeGpaInput,
  type CollegeGpaResult,
  type GpaMode,
  type GradingScaleId,
} from './types';
import { addCourse, removeCourse, updateCourse } from './validation';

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
  input: CollegeGpaInput;
  errors: CollegeGpaFieldErrors;
  result: CollegeGpaResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<CollegeGpaInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CollegeGpaForm({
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

      <div className={sectionClass}>
        <h3 className={headingClass}>Calculation mode</h3>
        <fieldset className="space-y-2">
          <legend className="sr-only">Calculation mode</legend>
          {(
            [
              ['semester', 'Semester GPA'],
              ['cumulative', 'Cumulative GPA'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-1"
                name="college-gpa-mode"
                checked={input.mode === value}
                onChange={() => onEdit({ mode: value as GpaMode })}
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="college-gpa-scale">
          Grading scale
          <span
            className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-border text-[10px] text-muted-foreground"
            title="Grading systems differ between colleges. Maps here are illustrative defaults."
          >
            i
          </span>
        </label>
        <select
          id="college-gpa-scale"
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

      {input.mode === 'cumulative' ? (
        <div className={`${sectionClass} space-y-3`}>
          <h3 className={headingClass}>Previous academic record</h3>
          <div>
            <label className={labelClass} htmlFor="college-prev-gpa">
              Previous GPA
            </label>
            <input
              id="college-prev-gpa"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.previousGpa}
              placeholder="e.g. 3.25"
              onChange={(e) => onEdit({ previousGpa: e.target.value })}
            />
            <FieldError message={errors.previousGpa} />
          </div>
          <div>
            <label className={labelClass} htmlFor="college-prev-cr">
              Previously completed credits
            </label>
            <input
              id="college-prev-cr"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.previousCredits}
              placeholder="e.g. 45"
              onChange={(e) => onEdit({ previousCredits: e.target.value })}
            />
            <FieldError message={errors.previousCredits} />
          </div>
        </div>
      ) : null}

      <div className={`${sectionClass} space-y-3`}>
        <div className="flex items-center justify-between gap-2">
          <h3 className={headingClass + ' mb-0'}>Courses</h3>
          <button
            type="button"
            className={btnClass}
            disabled={input.courses.length >= MAX_COURSES}
            onClick={() => onEdit({ courses: addCourse(input.courses) })}
          >
            Add course
          </button>
        </div>

        {input.courses.map((course, index) => {
          const rowErr = errors.courses?.[course.id];
          const pts = convertGradeToPoints(course.grade, input.scale);
          return (
            <div
              key={course.id}
              className="space-y-2 rounded-lg border border-border/70 bg-white p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-muted-foreground">
                  Course {index + 1}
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
              <div>
                <label className={labelClass} htmlFor={`${course.id}-name`}>
                  Course name
                </label>
                <input
                  id={`${course.id}-name`}
                  className={inputClass}
                  value={course.name}
                  placeholder="Optional"
                  onChange={(e) =>
                    onEdit({
                      courses: updateCourse(input.courses, course.id, {
                        name: e.target.value,
                      }),
                    })
                  }
                />
                <FieldError message={rowErr?.name} />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor={`${course.id}-grade`}>
                    Grade
                  </label>
                  {input.scale === 'percent' ? (
                    <input
                      id={`${course.id}-grade`}
                      type="number"
                      min={0}
                      max={100}
                      step="any"
                      className={inputClass}
                      value={course.grade}
                      placeholder="0–100"
                      onChange={(e) =>
                        onEdit({
                          courses: updateCourse(input.courses, course.id, {
                            grade: e.target.value,
                          }),
                        })
                      }
                    />
                  ) : (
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
                  )}
                  <FieldError message={rowErr?.grade} />
                </div>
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
              {pts != null ? (
                <p className="text-xs text-muted-foreground">
                  Grade points: {pts.toFixed(1)}
                  {course.credits.trim()
                    ? ` · Quality points preview uses × credits`
                    : ''}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Your GPA</h3>
        <input
          className={resultInputClass}
          readOnly
          value={
            result
              ? `${formatGPAResult(result.gpa)} / ${formatGPAResult(result.scaleMax)}`
              : ''
          }
          placeholder={incomplete ? 'Enter valid courses' : ''}
        />
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">GPA details</h3>
        {result ? (
          <div className="mt-3 space-y-3 text-sm text-accent">
            <p className="text-3xl font-semibold tabular-nums">
              {formatGPAResult(result.gpa)}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                / {formatGPAResult(result.scaleMax)}
              </span>
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>Courses counted: {result.coursesUsed}</li>
              <li>
                Semester credits: {result.semesterCredits} · quality points:{' '}
                {result.semesterQualityPoints}
              </li>
              {result.semesterGpa != null ? (
                <li>
                  Semester GPA: {formatGPAResult(result.semesterGpa)}
                </li>
              ) : null}
              {result.mode === 'cumulative' && result.previousGpa != null ? (
                <li>
                  Previous: {formatGPAResult(result.previousGpa)} ×{' '}
                  {result.previousCredits} credits
                </li>
              ) : null}
            </ul>
            {result.breakdown.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[18rem] border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="py-1 pr-2 font-semibold">Course</th>
                      <th className="py-1 pr-2 font-semibold">Grade</th>
                      <th className="py-1 pr-2 font-semibold">Cr</th>
                      <th className="py-1 font-semibold">QP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.breakdown.map((row) => (
                      <tr key={row.id} className="border-b border-border/60">
                        <td className="py-1 pr-2">{row.name}</td>
                        <td className="py-1 pr-2">{row.gradeLabel}</td>
                        <td className="py-1 pr-2 tabular-nums">{row.credits}</td>
                        <td className="py-1 tabular-nums">
                          {row.qualityPoints}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            <p className="text-xs text-muted-foreground">
              Your GPA is calculated using the grade points earned in each
              course, weighted by the number of credit hours assigned to that
              course.
            </p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter at least one course with a valid grade and credits
            {input.mode === 'cumulative'
              ? ', or previous GPA and credits'
              : ''}
            .
          </p>
        )}
      </div>
    </div>
  );
}
