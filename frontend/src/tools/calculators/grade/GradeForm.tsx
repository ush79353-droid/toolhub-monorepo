'use client';

import { formatGradeResult } from './calculation';
import {
  GUIDANCE_NOTE,
  LETTER_GRADES,
  MAX_ASSESSMENTS,
  MIN_ASSESSMENTS,
  MODE_OPTIONS,
  type GradeFieldErrors,
  type GradeInput,
  type GradeMode,
  type GradeResult,
} from './types';
import {
  addAssessment,
  removeAssessment,
  updateAssessment,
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
const suffixWrap = 'relative';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground';

interface Props {
  input: GradeInput;
  errors: GradeFieldErrors;
  result: GradeResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<GradeInput>) => void;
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

function statusLabel(status: GradeResult['targetStatus']): string {
  if (status === 'achievable') return 'Achievable';
  if (status === 'unachievable') return 'Not achievable (needs > 100%)';
  if (status === 'already-secured') return 'Target already secured';
  return '';
}

export function GradeForm({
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
        <h3 className={headingClass}>Grading method</h3>
        <fieldset className="space-y-2">
          <legend className="sr-only">Grading method</legend>
          {MODE_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-1"
                name="grade-mode"
                checked={input.mode === opt.id}
                onChange={() => onEdit({ mode: opt.id as GradeMode })}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div className={sectionClass}>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.allowBonus}
            onChange={(e) => onEdit({ allowBonus: e.target.checked })}
          />
          Allow bonus / obtained &gt; possible
        </label>
        <FieldError message={errors.letterBands} />
        <FieldError message={errors.gradePoints} />
      </div>

      {(input.mode === 'percentage' || input.mode === 'points') && (
        <div className={`${sectionClass} space-y-3`}>
          <h3 className={headingClass}>
            {input.mode === 'points' ? 'Points' : 'Marks'}
          </h3>
          <div>
            <label className={labelClass} htmlFor="gr-obtained">
              Obtained marks
              <InfoTip text="Points or marks earned." />
            </label>
            <input
              id="gr-obtained"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.obtained}
              placeholder="e.g. 85"
              onChange={(e) => onEdit({ obtained: e.target.value })}
            />
            <FieldError message={errors.obtained} />
          </div>
          <div>
            <label className={labelClass} htmlFor="gr-possible">
              Total possible marks
            </label>
            <input
              id="gr-possible"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.possible}
              placeholder="e.g. 100"
              onChange={(e) => onEdit({ possible: e.target.value })}
            />
            <FieldError message={errors.possible} />
          </div>
        </div>
      )}

      {input.mode === 'weighted' ? (
        <div className={`${sectionClass} space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className={`${headingClass} mb-0`}>Assessments</h3>
            <button
              type="button"
              className={btnClass}
              disabled={input.assessments.length >= MAX_ASSESSMENTS}
              onClick={() =>
                onEdit({ assessments: addAssessment(input.assessments) })
              }
            >
              Add assessment
            </button>
          </div>
          {input.assessments.map((row, index) => {
            const rowErr = errors.assessments?.[row.id];
            return (
              <div
                key={row.id}
                className="space-y-2 rounded-lg border border-border/70 bg-white p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-muted-foreground">
                    Assessment {index + 1}
                  </p>
                  <button
                    type="button"
                    className={btnClass}
                    disabled={input.assessments.length <= MIN_ASSESSMENTS}
                    onClick={() =>
                      onEdit({
                        assessments: removeAssessment(
                          input.assessments,
                          row.id,
                        ),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
                <div>
                  <label className={labelClass} htmlFor={`${row.id}-name`}>
                    Name
                  </label>
                  <input
                    id={`${row.id}-name`}
                    className={inputClass}
                    value={row.name}
                    placeholder="e.g. Midterm"
                    onChange={(e) =>
                      onEdit({
                        assessments: updateAssessment(
                          input.assessments,
                          row.id,
                          { name: e.target.value },
                        ),
                      })
                    }
                  />
                  <FieldError message={rowErr?.name} />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <div>
                    <label className={labelClass} htmlFor={`${row.id}-obt`}>
                      Obtained
                    </label>
                    <input
                      id={`${row.id}-obt`}
                      type="number"
                      step="any"
                      min={0}
                      className={inputClass}
                      value={row.obtained}
                      onChange={(e) =>
                        onEdit({
                          assessments: updateAssessment(
                            input.assessments,
                            row.id,
                            { obtained: e.target.value },
                          ),
                        })
                      }
                    />
                    <FieldError message={rowErr?.obtained} />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`${row.id}-pos`}>
                      Possible
                    </label>
                    <input
                      id={`${row.id}-pos`}
                      type="number"
                      step="any"
                      min={0}
                      className={inputClass}
                      value={row.possible}
                      onChange={(e) =>
                        onEdit({
                          assessments: updateAssessment(
                            input.assessments,
                            row.id,
                            { possible: e.target.value },
                          ),
                        })
                      }
                    />
                    <FieldError message={rowErr?.possible} />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`${row.id}-wt`}>
                      Weight %
                    </label>
                    <div className={suffixWrap}>
                      <input
                        id={`${row.id}-wt`}
                        type="number"
                        step="any"
                        min={0}
                        className={`${inputClass} pr-8`}
                        value={row.weight}
                        onChange={(e) =>
                          onEdit({
                            assessments: updateAssessment(
                              input.assessments,
                              row.id,
                              { weight: e.target.value },
                            ),
                          })
                        }
                      />
                      <span className={suffixClass}>%</span>
                    </div>
                    <FieldError message={rowErr?.weight} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {(input.mode === 'letter' ||
        (input.mode === 'grade-points' && !input.useLetterForPoints)) && (
        <div className={`${sectionClass} space-y-3`}>
          <h3 className={headingClass}>Percentage</h3>
          <div>
            <label className={labelClass} htmlFor="gr-pct">
              Grade percentage
            </label>
            <div className={suffixWrap}>
              <input
                id="gr-pct"
                type="number"
                step="any"
                min={0}
                max={100}
                className={`${inputClass} pr-8`}
                value={input.percentInput}
                placeholder="e.g. 87.5"
                onChange={(e) => onEdit({ percentInput: e.target.value })}
              />
              <span className={suffixClass}>%</span>
            </div>
            <FieldError message={errors.percentInput} />
          </div>
        </div>
      )}

      {input.mode === 'grade-points' ? (
        <div className={`${sectionClass} space-y-3`}>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.useLetterForPoints}
              onChange={(e) =>
                onEdit({ useLetterForPoints: e.target.checked })
              }
            />
            Convert from letter grade instead of percentage
          </label>
          {input.useLetterForPoints ? (
            <div>
              <label className={labelClass} htmlFor="gr-letter">
                Letter grade
              </label>
              <select
                id="gr-letter"
                className={selectClass}
                value={input.letterInput}
                onChange={(e) => onEdit({ letterInput: e.target.value })}
              >
                <option value="">Select</option>
                {LETTER_GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <FieldError message={errors.letterInput} />
            </div>
          ) : null}
        </div>
      ) : null}

      {input.mode === 'target' ? (
        <div className={`${sectionClass} space-y-3`}>
          <h3 className={headingClass}>Target grade</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="gr-cur">
                Current grade %
              </label>
              <input
                id="gr-cur"
                type="number"
                step="any"
                min={0}
                className={inputClass}
                value={input.currentGrade}
                placeholder="e.g. 80"
                onChange={(e) => onEdit({ currentGrade: e.target.value })}
              />
              <FieldError message={errors.currentGrade} />
            </div>
            <div>
              <label className={labelClass} htmlFor="gr-comp">
                Completed weight %
              </label>
              <input
                id="gr-comp"
                type="number"
                step="any"
                min={0}
                className={inputClass}
                value={input.completedWeight}
                placeholder="e.g. 60"
                onChange={(e) => onEdit({ completedWeight: e.target.value })}
              />
              <FieldError message={errors.completedWeight} />
            </div>
            <div>
              <label className={labelClass} htmlFor="gr-tgt">
                Desired final grade %
              </label>
              <input
                id="gr-tgt"
                type="number"
                step="any"
                min={0}
                className={inputClass}
                value={input.targetGrade}
                placeholder="e.g. 90"
                onChange={(e) => onEdit({ targetGrade: e.target.value })}
              />
              <FieldError message={errors.targetGrade} />
            </div>
            <div>
              <label className={labelClass} htmlFor="gr-rem">
                Remaining weight %
              </label>
              <input
                id="gr-rem"
                type="number"
                step="any"
                min={0}
                className={inputClass}
                value={input.remainingWeight}
                placeholder="e.g. 40"
                onChange={(e) => onEdit({ remainingWeight: e.target.value })}
              />
              <FieldError message={errors.remainingWeight} />
            </div>
          </div>
        </div>
      ) : null}

      <div className={`${sectionClass} space-y-2`}>
        <details>
          <summary className="cursor-pointer text-sm font-semibold text-accent">
            Custom letter bands &amp; grade points
          </summary>
          <p className="mt-2 text-xs text-muted-foreground">
            Illustrative defaults — edit to match your school. Confirm no
            overlapping band minima.
          </p>
          <div className="mt-3 grid max-h-40 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
            {input.letterBands.map((band) => (
              <div key={band.letter} className="flex items-center gap-1">
                <span className="w-8 text-xs font-medium">{band.letter}</span>
                <input
                  type="number"
                  step="any"
                  min={0}
                  max={100}
                  className="h-9 w-full rounded-lg border border-border px-2 text-sm"
                  value={band.minPercent}
                  title="Min %"
                  onChange={(e) =>
                    onEdit({
                      letterBands: input.letterBands.map((b) =>
                        b.letter === band.letter
                          ? { ...b, minPercent: e.target.value }
                          : b,
                      ),
                    })
                  }
                />
              </div>
            ))}
          </div>
          <div className="mt-3 grid max-h-40 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
            {input.gradePoints.map((row) => (
              <div key={row.letter} className="flex items-center gap-1">
                <span className="w-8 text-xs font-medium">{row.letter}</span>
                <input
                  type="number"
                  step="any"
                  min={0}
                  className="h-9 w-full rounded-lg border border-border px-2 text-sm"
                  value={row.points}
                  onChange={(e) =>
                    onEdit({
                      gradePoints: input.gradePoints.map((g) =>
                        g.letter === row.letter
                          ? { ...g, points: e.target.value }
                          : g,
                      ),
                    })
                  }
                />
              </div>
            ))}
          </div>
        </details>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {result ? (
          <div className="mt-3 space-y-3 text-sm text-accent">
            {result.mode === 'target' && result.requiredScore != null ? (
              <>
                <p className="text-3xl font-semibold tabular-nums">
                  {formatGradeResult(result.requiredScore)}%
                </p>
                <p
                  className={`text-sm font-medium ${
                    result.targetStatus === 'achievable'
                      ? 'text-emerald-700'
                      : result.targetStatus === 'already-secured'
                        ? 'text-sky-700'
                        : 'text-amber-700'
                  }`}
                >
                  {statusLabel(result.targetStatus)}
                </p>
              </>
            ) : (
              <>
                {result.percentage != null ? (
                  <p className="text-3xl font-semibold tabular-nums">
                    {formatGradeResult(result.percentage)}%
                    {result.letterGrade ? (
                      <span className="ml-2 rounded-md bg-primary/10 px-2 py-0.5 text-lg font-semibold text-primary">
                        {result.letterGrade}
                      </span>
                    ) : null}
                  </p>
                ) : result.letterGrade ? (
                  <p className="text-3xl font-semibold">{result.letterGrade}</p>
                ) : null}
                {result.gradePoints != null ? (
                  <input
                    className={resultInputClass}
                    readOnly
                    value={`Grade points ${formatGradeResult(result.gradePoints)} / ${formatGradeResult(result.scaleMax)}`}
                  />
                ) : null}
              </>
            )}
            <ul className="space-y-1 text-xs text-muted-foreground">
              {result.assessmentCount > 0 ? (
                <li>Assessments: {result.assessmentCount}</li>
              ) : null}
              {result.weightStatus !== 'n/a' ? (
                <li>
                  Weight completion: {formatGradeResult(result.totalWeight)}% (
                  {result.weightStatus})
                </li>
              ) : null}
              {result.totalObtained != null && result.totalPossible != null ? (
                <li>
                  Marks: {formatGradeResult(result.totalObtained)} /{' '}
                  {formatGradeResult(result.totalPossible)}
                </li>
              ) : null}
            </ul>
            {result.weightNote ? (
              <p className="text-xs text-amber-800">{result.weightNote}</p>
            ) : null}
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            {incomplete
              ? 'Enter valid inputs for the selected method.'
              : 'Unable to calculate.'}
          </p>
        )}
      </div>
    </div>
  );
}
