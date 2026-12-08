'use client';

import {
  convertGradeToNumeric,
  formatGWAResult,
  generateCalculationBreakdown,
} from './calculation';
import {
  EMPTY_RESULT_MESSAGE,
  GRADE_POINT_5_OPTIONS,
  GRADING_SYSTEM_OPTIONS,
  GUIDANCE_NOTE,
  MAX_COURSES,
  MIN_COURSES,
  PLUS_MINUS_LETTERS,
  SIMPLE_LETTERS,
  type GradingSystemId,
  type GwaFieldErrors,
  type GwaInput,
  type GwaResult,
} from './types';
import { addCourse, removeCourse, updateCourse } from './validation';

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
  input: GwaInput;
  errors: GwaFieldErrors;
  result: GwaResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<GwaInput>) => void;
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

function GradeInput({
  courseId,
  grade,
  system,
  onChange,
}: {
  courseId: string;
  grade: string;
  system: GradingSystemId;
  onChange: (value: string) => void;
}) {
  if (system === 'gradePoint5') {
    return (
      <select
        id={`${courseId}-grade`}
        className={selectClass}
        value={grade}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select</option>
        {GRADE_POINT_5_OPTIONS.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
    );
  }

  if (system === 'letterSimple') {
    return (
      <select
        id={`${courseId}-grade`}
        className={selectClass}
        value={grade}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select</option>
        {SIMPLE_LETTERS.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
    );
  }

  if (system === 'letterPlusMinus') {
    return (
      <select
        id={`${courseId}-grade`}
        className={selectClass}
        value={grade}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select</option>
        {PLUS_MINUS_LETTERS.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
    );
  }

  return (
    <input
      id={`${courseId}-grade`}
      type="number"
      min={0}
      max={100}
      step="any"
      className={inputClass}
      value={grade}
      placeholder="0–100"
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function GwaForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  const systemMeta = GRADING_SYSTEM_OPTIONS.find((s) => s.id === input.system);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="gwa-system">
          Grading system
          <InfoTip text="Maps for letter grades are illustrative. Confirm your university’s official conversion table." />
        </label>
        <select
          id="gwa-system"
          className={selectClass}
          value={input.system}
          onChange={(e) =>
            onEdit({ system: e.target.value as GradingSystemId })
          }
        >
          {GRADING_SYSTEM_OPTIONS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        {systemMeta ? (
          <p className="mt-2 text-xs text-muted-foreground">
            {systemMeta.description}
          </p>
        ) : null}
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <div className="flex items-center justify-between gap-2">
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

        {input.courses.map((course, index) => {
          const rowErr = errors.courses?.[course.id];
          const numeric = convertGradeToNumeric(course.grade, input.system);
          return (
            <div
              key={course.id}
              className="space-y-2 rounded-lg border border-border/70 bg-white p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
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
                  Course
                </label>
                <input
                  id={`${course.id}-name`}
                  className={inputClass}
                  value={course.name}
                  placeholder="Optional name"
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
                  <label
                    className={labelClass}
                    htmlFor={`${course.id}-grade`}
                  >
                    Grade
                  </label>
                  <GradeInput
                    courseId={course.id}
                    grade={course.grade}
                    system={input.system}
                    onChange={(value) =>
                      onEdit({
                        courses: updateCourse(input.courses, course.id, {
                          grade: value,
                        }),
                      })
                    }
                  />
                  <FieldError message={rowErr?.grade} />
                </div>
                <div>
                  <label
                    className={labelClass}
                    htmlFor={`${course.id}-units`}
                  >
                    Units
                  </label>
                  <input
                    id={`${course.id}-units`}
                    type="number"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={course.units}
                    placeholder="e.g. 3"
                    onChange={(e) =>
                      onEdit({
                        courses: updateCourse(input.courses, course.id, {
                          units: e.target.value,
                        }),
                      })
                    }
                  />
                  <FieldError message={rowErr?.units} />
                </div>
              </div>
              {numeric != null && course.units.trim() ? (
                <p className="text-xs text-muted-foreground">
                  Numeric grade: {numeric} · Weighted = grade × units
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Your GWA</h3>
        {result ? (
          <div className="mt-3 space-y-3 text-sm text-accent">
            <p className="text-xs font-medium text-muted-foreground">
              General Weighted Average
            </p>
            <p className="text-3xl font-semibold tabular-nums">
              {formatGWAResult(result.gwa, result.system)}
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>Courses included: {result.coursesUsed}</li>
              <li>Total academic units: {result.totalUnits}</li>
              <li>Total weighted grades: {result.totalWeighted}</li>
              <li>Grading system: {result.systemLabel}</li>
            </ul>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
            <div className="rounded-lg border border-border/60 bg-white/70 px-3 py-2">
              <p className="mb-1 text-xs font-semibold text-accent">
                Calculation breakdown
              </p>
              <pre className="whitespace-pre-wrap font-mono text-[11px] leading-5 text-muted-foreground">
                {generateCalculationBreakdown(
                  result.breakdown,
                  result.totalWeighted,
                  result.totalUnits,
                  result.gwa,
                  result.system,
                )}
              </pre>
            </div>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            {incomplete
              ? EMPTY_RESULT_MESSAGE
              : 'Unable to calculate GWA from the current inputs.'}
          </p>
        )}
      </div>
    </div>
  );
}
