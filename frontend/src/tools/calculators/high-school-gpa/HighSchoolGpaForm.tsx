'use client';

import {
  convertGradeToPoints,
  formatGPAResult,
  generateGPABreakdown,
} from './calculation';
import {
  COURSE_TYPES,
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  LETTER_GRADES,
  MAX_COURSES,
  METHOD_OPTIONS,
  MIN_COURSES,
  SCALE_OPTIONS,
  usesCourseBonuses,
  type CourseType,
  type GpaMethod,
  type GradingScaleId,
  type HsGpaFieldErrors,
  type HsGpaInput,
  type HsGpaResult,
  type LetterGrade,
  type WeightBonuses,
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
  input: HsGpaInput;
  errors: HsGpaFieldErrors;
  result: HsGpaResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<HsGpaInput>) => void;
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

export function HighSchoolGpaForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  const showBonuses = usesCourseBonuses(input.method);
  const isPercent = input.scale === 'percent';

  const updateBonus = (key: keyof WeightBonuses, value: string) => {
    onEdit({ bonuses: { ...input.bonuses, [key]: value } });
  };

  const updateCustomRow = (letter: LetterGrade, points: string) => {
    onEdit({
      customScale: input.customScale.map((r) =>
        r.letter === letter ? { ...r, points } : r,
      ),
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className={headingClass}>Choose GPA calculation method</h3>
        <fieldset className="space-y-2">
          <legend className="sr-only">GPA calculation method</legend>
          {METHOD_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-1"
                name="hs-gpa-method"
                checked={input.method === opt.id}
                onChange={() => onEdit({ method: opt.id as GpaMethod })}
              />
              <span>
                <span className="font-medium">{opt.label}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {opt.description}
                </span>
              </span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="hs-gpa-scale">
          Grading scale
          <InfoTip text="Schools differ. Letter maps and percent bands here are illustrative defaults." />
        </label>
        <select
          id="hs-gpa-scale"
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

      {showBonuses ? (
        <div className={`${sectionClass} space-y-2`}>
          <h3 className={headingClass}>Course-type bonuses</h3>
          <FieldError message={errors.bonuses} />
          <p className="text-xs text-muted-foreground">
            Added to grade points before × credits. Unweighted mode ignores
            these.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {(
              [
                ['regular', 'Regular'],
                ['honors', 'Honors'],
                ['ap', 'AP'],
                ['ib', 'IB'],
                ['custom', 'Custom'],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`bonus-${key}`}>
                  {label} (+pts)
                </label>
                <input
                  id={`bonus-${key}`}
                  type="number"
                  step="any"
                  min={0}
                  className={inputClass}
                  value={input.bonuses[key]}
                  onChange={(e) => updateBonus(key, e.target.value)}
                />
              </div>
            ))}
          </div>
        </div>
      ) : null}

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
          const pts = convertGradeToPoints(
            course.grade,
            input.scale,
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
              <div className="grid gap-2 sm:grid-cols-3">
                <div>
                  <label
                    className={labelClass}
                    htmlFor={`${course.id}-grade`}
                  >
                    {isPercent ? 'Percentage' : 'Grade'}
                  </label>
                  {isPercent ? (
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
                <div>
                  <label
                    className={labelClass}
                    htmlFor={`${course.id}-type`}
                  >
                    Type
                  </label>
                  <select
                    id={`${course.id}-type`}
                    className={selectClass}
                    value={course.type}
                    onChange={(e) =>
                      onEdit({
                        courses: updateCourse(input.courses, course.id, {
                          type: e.target.value as CourseType,
                        }),
                      })
                    }
                  >
                    {COURSE_TYPES.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {pts != null ? (
                <p className="text-xs text-muted-foreground">
                  Base points: {pts.toFixed(2)}
                  {showBonuses ? ' · bonuses apply in weighted/custom modes' : ''}
                </p>
              ) : null}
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
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>
                Unweighted GPA: {formatGPAResult(result.unweightedGpa)}
              </li>
              {result.showsWeighted ? (
                <li>
                  Weighted GPA: {formatGPAResult(result.weightedGpa)}
                </li>
              ) : null}
              <li>Total courses: {result.coursesUsed}</li>
              <li>Total credits: {result.totalCredits}</li>
              <li>
                Total grade points (unweighted):{' '}
                {result.totalUnweightedQuality}
              </li>
              {result.showsWeighted ? (
                <li>
                  Total grade points (weighted): {result.totalWeightedQuality}
                </li>
              ) : null}
              <li>Grading scale: {result.scaleLabel}</li>
            </ul>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[18rem] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-1 pr-2 font-semibold">Course</th>
                    <th className="py-1 pr-2 font-semibold">Pts</th>
                    <th className="py-1 pr-2 font-semibold">Cr</th>
                    {result.showsWeighted ? (
                      <th className="py-1 font-semibold">Wtd</th>
                    ) : (
                      <th className="py-1 font-semibold">QP</th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {result.breakdown.map((row) => (
                    <tr key={row.id} className="border-b border-border/60">
                      <td className="py-1 pr-2">{row.name}</td>
                      <td className="py-1 pr-2 tabular-nums">
                        {row.basePoints}
                      </td>
                      <td className="py-1 pr-2 tabular-nums">{row.credits}</td>
                      <td className="py-1 tabular-nums">
                        {result.showsWeighted
                          ? row.weightedPoints
                          : row.unweightedQuality}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <pre className="whitespace-pre-wrap rounded-lg border border-border/60 bg-white/70 px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
              {generateGPABreakdown(result.breakdown, result.showsWeighted)}
            </pre>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            {incomplete ? EMPTY_RESULT_MESSAGE : 'Unable to calculate.'}
          </p>
        )}
      </div>
    </div>
  );
}
