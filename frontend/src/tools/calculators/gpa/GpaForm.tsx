'use client';

import {
  convertGradeToPoints,
  formatGPAResult,
} from './calculation';
import {
  GUIDANCE_NOTE,
  LETTER_GRADES,
  MAX_COURSES,
  MIN_COURSES,
  MODE_OPTIONS,
  SCALE_OPTIONS,
  gradeEntryKind,
  type CustomScaleRow,
  type GpaFieldErrors,
  type GpaInput,
  type GpaMode,
  type GpaResult,
  type GradingScaleId,
  type LetterGrade,
} from './types';
import {
  addCourse,
  duplicateCourse,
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
  input: GpaInput;
  errors: GpaFieldErrors;
  result: GpaResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<GpaInput>) => void;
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

export function GpaForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  const entry = gradeEntryKind(input.mode, input.scale);
  const showCourses = input.mode !== 'cumulative';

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
                name="gpa-mode"
                checked={input.mode === opt.id}
                onChange={() => onEdit({ mode: opt.id as GpaMode })}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="gpa-scale">
          Grading scale
          <InfoTip text="Institutions differ. Maps here are illustrative defaults or your custom points." />
        </label>
        <select
          id="gpa-scale"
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

      {input.scale === 'custom' ? (
        <div className={`${sectionClass} space-y-2`}>
          <h3 className={headingClass}>Custom letter → points</h3>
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

      {input.mode === 'cumulative' ? (
        <div className={`${sectionClass} space-y-3`}>
          <h3 className={headingClass}>Cumulative GPA inputs</h3>
          <div>
            <label className={labelClass} htmlFor="gpa-prev">
              Previous cumulative GPA
            </label>
            <input
              id="gpa-prev"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.previousGpa}
              placeholder="e.g. 3.40"
              onChange={(e) => onEdit({ previousGpa: e.target.value })}
            />
            <FieldError message={errors.previousGpa} />
          </div>
          <div>
            <label className={labelClass} htmlFor="gpa-prev-cr">
              Previously completed credits
            </label>
            <input
              id="gpa-prev-cr"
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
            <label className={labelClass} htmlFor="gpa-sem">
              New semester GPA
            </label>
            <input
              id="gpa-sem"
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
            <label className={labelClass} htmlFor="gpa-sem-cr">
              New semester credit hours
            </label>
            <input
              id="gpa-sem-cr"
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
      ) : null}

      {showCourses ? (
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
          <p className="text-xs text-muted-foreground">
            Grade entry:{' '}
            {entry === 'letter'
              ? 'letter grades'
              : entry === 'percent'
                ? 'percentages (illustrative → 4.0 map)'
                : 'direct grade points'}
          </p>

          {input.courses.map((course, index) => {
            const rowErr = errors.courses?.[course.id];
            const pts = convertGradeToPoints(
              course.grade,
              input.scale,
              entry,
              input.customScale,
            );
            return (
              <div
                key={course.id}
                className="space-y-2 rounded-lg border border-border/70 bg-white p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-muted-foreground">
                    Course {index + 1}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className={btnClass}
                      disabled={input.courses.length >= MAX_COURSES}
                      onClick={() =>
                        onEdit({
                          courses: duplicateCourse(input.courses, course.id),
                        })
                      }
                    >
                      Duplicate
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
                    <label
                      className={labelClass}
                      htmlFor={`${course.id}-grade`}
                    >
                      {entry === 'points'
                        ? 'Grade points'
                        : entry === 'percent'
                          ? 'Percentage'
                          : 'Letter grade'}
                    </label>
                    {entry === 'letter' ? (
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
                    ) : (
                      <input
                        id={`${course.id}-grade`}
                        type="number"
                        min={0}
                        max={entry === 'percent' ? 100 : undefined}
                        step="any"
                        className={inputClass}
                        value={course.grade}
                        placeholder={
                          entry === 'percent' ? '0–100' : 'e.g. 3.7'
                        }
                        onChange={(e) =>
                          onEdit({
                            courses: updateCourse(input.courses, course.id, {
                              grade: e.target.value,
                            }),
                          })
                        }
                      />
                    )}
                    <FieldError message={rowErr?.grade} />
                  </div>
                  <div>
                    <label
                      className={labelClass}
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
                {pts != null ? (
                  <p className="text-xs text-muted-foreground">
                    Grade points: {pts.toFixed(2)}
                    {course.credits.trim()
                      ? ` · Quality points = GP × credits`
                      : ''}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}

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
                    Previous: {formatGPAResult(result.previousGpa ?? 0)} ×{' '}
                    {result.previousCredits} credits
                  </li>
                  <li>
                    New semester: {formatGPAResult(result.semesterGpa ?? 0)} ×{' '}
                    {result.totalCredits - result.previousCredits} credits
                  </li>
                  <li>
                    Updated cumulative GPA: {formatGPAResult(result.gpa)}
                  </li>
                </>
              ) : (
                <>
                  <li>Courses counted: {result.coursesUsed}</li>
                  <li>
                    Total credits: {result.totalCredits} · quality points:{' '}
                    {result.totalQualityPoints}
                  </li>
                  {result.semesterGpa != null ? (
                    <li>
                      Semester GPA: {formatGPAResult(result.semesterGpa)}
                    </li>
                  ) : null}
                </>
              )}
            </ul>
            {result.distribution.length > 0 ? (
              <p className="text-xs text-muted-foreground">
                Grade mix:{' '}
                {result.distribution
                  .map((d) => `${d.letter}×${d.count}`)
                  .join(', ')}
              </p>
            ) : null}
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
                        <td className="py-1 pr-2 tabular-nums">
                          {row.credits}
                        </td>
                        <td className="py-1 tabular-nums">
                          {row.qualityPoints}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            {incomplete
              ? input.mode === 'cumulative'
                ? 'Enter previous and new semester GPA with credit hours.'
                : 'Enter at least one course with a valid grade and credits.'
              : 'Unable to calculate.'}
          </p>
        )}
      </div>
    </div>
  );
}
