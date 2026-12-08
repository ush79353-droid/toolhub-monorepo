'use client';

import { formatCurveResults } from './calculation';
import {
  GUIDANCE_NOTE,
  MAX_STUDENTS,
  METHOD_OPTIONS,
  MIN_STUDENTS,
  RESCALE_OPTIONS,
  compatibleRescales,
  type CurveMethod,
  type GradeCurveFieldErrors,
  type GradeCurveInput,
  type GradeCurveResult,
  type RescaleOption,
} from './types';
import {
  addStudent,
  clearStudentGrades,
  removeStudent,
  updateStudent,
} from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';
const btnClass =
  'inline-flex h-9 items-center justify-center rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/40';

interface Props {
  input: GradeCurveInput;
  errors: GradeCurveFieldErrors;
  result: GradeCurveResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<GradeCurveInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function GradeCurveForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  const allowed = compatibleRescales(input.method);
  const showBonus = input.rescale === 'fixed';
  const showTargetMean =
    input.rescale === 'target-mean' ||
    (input.method === 'bell' && input.rescale !== 'fixed');
  const showTargetSd =
    input.method === 'bell' && input.rescale !== 'fixed';
  const showNewMin =
    input.method === 'linear' && input.rescale !== 'fixed';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className={headingClass}>Choose a method</h3>
        <fieldset className="space-y-2">
          <legend className="sr-only">Grading method</legend>
          {METHOD_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-1"
                name="curve-method"
                checked={input.method === opt.id}
                onChange={() => {
                  const nextMethod = opt.id as CurveMethod;
                  const nextAllowed = compatibleRescales(nextMethod);
                  const patch: Partial<GradeCurveInput> = {
                    method: nextMethod,
                  };
                  if (!nextAllowed.includes(input.rescale)) {
                    patch.rescale = nextAllowed[0];
                  }
                  onEdit(patch);
                }}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className={sectionClass}>
        <h3 className={headingClass}>How to rescale?</h3>
        <fieldset className="space-y-2">
          <legend className="sr-only">Rescale option</legend>
          {RESCALE_OPTIONS.map((opt) => {
            const enabled = allowed.includes(opt.id);
            return (
              <label
                key={opt.id}
                className={`flex items-start gap-2 text-sm ${
                  enabled ? 'text-accent' : 'text-muted-foreground'
                }`}
              >
                <input
                  type="radio"
                  className="mt-1"
                  name="curve-rescale"
                  disabled={!enabled}
                  checked={input.rescale === opt.id}
                  onChange={() =>
                    onEdit({ rescale: opt.id as RescaleOption })
                  }
                />
                <span>
                  {opt.label}
                  {!enabled ? ' (not used with this method)' : ''}
                </span>
              </label>
            );
          })}
        </fieldset>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="gc-max">
            Highest possible grade
          </label>
          <input
            id="gc-max"
            type="number"
            step="any"
            min={0}
            className={inputClass}
            value={input.highestPossible}
            placeholder="100"
            onChange={(e) => onEdit({ highestPossible: e.target.value })}
          />
          <FieldError message={errors.highestPossible} />
        </div>
        {showNewMin ? (
          <div>
            <label className={labelClass} htmlFor="gc-newmin">
              New minimum (linear)
            </label>
            <input
              id="gc-newmin"
              type="number"
              step="any"
              className={inputClass}
              value={input.newMin}
              placeholder="0"
              onChange={(e) => onEdit({ newMin: e.target.value })}
            />
            <FieldError message={errors.newMin} />
          </div>
        ) : null}
        {showBonus ? (
          <div>
            <label className={labelClass} htmlFor="gc-bonus">
              Bonus points
            </label>
            <input
              id="gc-bonus"
              type="number"
              step="any"
              className={inputClass}
              value={input.bonusPoints}
              placeholder="e.g. 10"
              onChange={(e) => onEdit({ bonusPoints: e.target.value })}
            />
            <FieldError message={errors.bonusPoints} />
          </div>
        ) : null}
        {showTargetMean ? (
          <div>
            <label className={labelClass} htmlFor="gc-tmean">
              Target mean
            </label>
            <input
              id="gc-tmean"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.targetMean}
              placeholder="e.g. 75"
              onChange={(e) => onEdit({ targetMean: e.target.value })}
            />
            <FieldError message={errors.targetMean} />
          </div>
        ) : null}
        {showTargetSd ? (
          <div>
            <label className={labelClass} htmlFor="gc-tsd">
              Target standard deviation
            </label>
            <input
              id="gc-tsd"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.targetSd}
              placeholder="e.g. 10"
              onChange={(e) => onEdit({ targetSd: e.target.value })}
            />
            <FieldError message={errors.targetSd} />
          </div>
        ) : null}
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className={`${headingClass} mb-0`}>
            Grades (you may include up to {MAX_STUDENTS} students)
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={btnClass}
              disabled={input.students.length >= MAX_STUDENTS}
              onClick={() => onEdit({ students: addStudent(input.students) })}
            >
              Add student
            </button>
            <button
              type="button"
              className={btnClass}
              onClick={() =>
                onEdit({ students: clearStudentGrades(input.students) })
              }
            >
              Clear grades
            </button>
          </div>
        </div>
        {input.students.map((row, index) => (
          <div key={row.id} className="space-y-1">
            <div className="flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <label className={labelClass} htmlFor={row.id}>
                  Student {index + 1}&apos;s grade
                </label>
                <input
                  id={row.id}
                  type="number"
                  step="any"
                  min={0}
                  className={inputClass}
                  value={row.grade}
                  placeholder="e.g. 72"
                  onChange={(e) =>
                    onEdit({
                      students: updateStudent(
                        input.students,
                        row.id,
                        e.target.value,
                      ),
                    })
                  }
                />
              </div>
              <button
                type="button"
                className={btnClass}
                disabled={input.students.length <= MIN_STUDENTS}
                onClick={() =>
                  onEdit({
                    students: removeStudent(input.students, row.id),
                  })
                }
              >
                Remove
              </button>
            </div>
            <FieldError message={errors.students?.[row.id]} />
          </div>
        ))}
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {result ? (
          <div className="mt-3 space-y-3 text-sm text-accent">
            <p className="text-2xl font-semibold tabular-nums">
              Curved mean {formatCurveResults(result.stats.curvedMean)}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                (was {formatCurveResults(result.stats.originalMean)})
              </span>
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>Students: {result.stats.count}</li>
              <li>
                Original high/low:{' '}
                {formatCurveResults(result.stats.originalHigh)} /{' '}
                {formatCurveResults(result.stats.originalLow)}
              </li>
              <li>
                Curved high/low: {formatCurveResults(result.stats.curvedHigh)}{' '}
                / {formatCurveResults(result.stats.curvedLow)}
              </li>
              <li>
                Method: {result.method} · Rescale: {result.rescale} · Max:{' '}
                {formatCurveResults(result.highestPossible)}
              </li>
              {result.stats.originalPopulationSd != null ? (
                <li>
                  Population σ:{' '}
                  {formatCurveResults(result.stats.originalPopulationSd)}
                  {result.stats.originalSampleSd != null
                    ? ` · Sample s: ${formatCurveResults(result.stats.originalSampleSd)}`
                    : ''}
                </li>
              ) : null}
            </ul>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[20rem] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-1 pr-2 font-semibold">Student</th>
                    <th className="py-1 pr-2 font-semibold">Original</th>
                    <th className="py-1 pr-2 font-semibold">Curved</th>
                    <th className="py-1 font-semibold">Δ</th>
                  </tr>
                </thead>
                <tbody>
                  {result.students.map((s) => (
                    <tr key={s.id} className="border-b border-border/60">
                      <td className="py-1 pr-2">Student {s.index}</td>
                      <td className="py-1 pr-2 tabular-nums">
                        {formatCurveResults(s.original)}
                      </td>
                      <td className="py-1 pr-2 tabular-nums">
                        {formatCurveResults(s.curved)}
                      </td>
                      <td className="py-1 tabular-nums">
                        {s.difference >= 0 ? '+' : ''}
                        {formatCurveResults(s.difference)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {result.warnings.length > 0 ? (
              <ul className="space-y-1 text-xs text-amber-800">
                {result.warnings.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            ) : null}
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            {incomplete
              ? 'Enter valid student grades and method settings.'
              : 'Unable to calculate.'}
          </p>
        )}
      </div>
    </div>
  );
}
