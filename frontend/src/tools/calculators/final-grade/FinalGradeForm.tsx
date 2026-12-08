'use client';

import { formatFinalGradeResult } from './calculation';
import {
  GUIDANCE_NOTE,
  MAX_ASSIGNMENTS,
  MIN_ASSIGNMENTS,
  MODE_OPTIONS,
  type FinalGradeFieldErrors,
  type FinalGradeInput,
  type FinalGradeMode,
  type FinalGradeResult,
} from './types';
import {
  addAssignment,
  clearAssignments,
  removeAssignment,
  updateAssignment,
} from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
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
  input: FinalGradeInput;
  errors: FinalGradeFieldErrors;
  result: FinalGradeResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<FinalGradeInput>) => void;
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
        <InfoTip text={tip} />
      </label>
      <div className={suffixWrap}>
        <input
          id={id}
          type="number"
          step="any"
          min={0}
          max={100}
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

function statusLabel(status: FinalGradeResult['targetStatus']): string {
  if (status === 'achievable') return 'Achievable';
  if (status === 'unachievable') return 'Not achievable with final alone';
  if (status === 'already-secured') return 'Target already secured';
  return '';
}

export function FinalGradeForm({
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
          {MODE_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="mt-1"
                name="final-grade-mode"
                checked={input.mode === opt.id}
                onChange={() => onEdit({ mode: opt.id as FinalGradeMode })}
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
            checked={input.showLetterGrade}
            onChange={(e) => onEdit({ showLetterGrade: e.target.checked })}
          />
          Show illustrative letter grade (default US-style bands)
        </label>
      </div>

      {(input.mode === 'final-course' || input.mode === 'required-exam') && (
        <div className={`${sectionClass} space-y-3`}>
          <h3 className={headingClass}>Current grade &amp; final exam</h3>
          <PercentField
            id="fg-current"
            label="Current grade"
            tip="Course average before (or excluding) the final exam, as a percent."
            value={input.currentGrade}
            placeholder="e.g. 85"
            error={errors.currentGrade}
            onChange={(v) => onEdit({ currentGrade: v })}
          />
          <PercentField
            id="fg-weight"
            label="Final exam weight"
            tip="Percent of the course grade assigned to the final exam (0–100)."
            value={input.examWeight}
            placeholder="e.g. 30"
            error={errors.examWeight}
            onChange={(v) => onEdit({ examWeight: v })}
          />
          {input.mode === 'final-course' ? (
            <PercentField
              id="fg-exam"
              label="Expected final exam score"
              tip="Projected or actual final exam percent."
              value={input.examScore}
              placeholder="e.g. 90"
              error={errors.examScore}
              onChange={(v) => onEdit({ examScore: v })}
            />
          ) : (
            <PercentField
              id="fg-target"
              label="Target course grade"
              tip="Desired final course percent (e.g. 60 pass, 70 C, 80 B, 90 A)."
              value={input.targetGrade}
              placeholder="e.g. 90"
              error={errors.targetGrade}
              onChange={(v) => onEdit({ targetGrade: v })}
            />
          )}
        </div>
      )}

      {input.mode === 'points' ? (
        <div className={`${sectionClass} space-y-3`}>
          <h3 className={headingClass}>Points</h3>
          <div>
            <label className={labelClass} htmlFor="fg-pts-earned">
              Points earned
              <InfoTip text="Total points earned so far (before optional final)." />
            </label>
            <input
              id="fg-pts-earned"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.pointsEarned}
              placeholder="e.g. 450"
              onChange={(e) => onEdit({ pointsEarned: e.target.value })}
            />
            <FieldError message={errors.pointsEarned} />
          </div>
          <div>
            <label className={labelClass} htmlFor="fg-pts-possible">
              Total possible points
              <InfoTip text="Total points available for the work entered above." />
            </label>
            <input
              id="fg-pts-possible"
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={input.pointsPossible}
              placeholder="e.g. 500"
              onChange={(e) => onEdit({ pointsPossible: e.target.value })}
            />
            <FieldError message={errors.pointsPossible} />
          </div>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.includeFinalExamPoints}
              onChange={(e) =>
                onEdit({ includeFinalExamPoints: e.target.checked })
              }
            />
            Include additional final exam points
          </label>
          {input.includeFinalExamPoints ? (
            <>
              <div>
                <label className={labelClass} htmlFor="fg-fe-earned">
                  Final exam points earned
                </label>
                <input
                  id="fg-fe-earned"
                  type="number"
                  step="any"
                  min={0}
                  className={inputClass}
                  value={input.finalExamPointsEarned}
                  placeholder="e.g. 90"
                  onChange={(e) =>
                    onEdit({ finalExamPointsEarned: e.target.value })
                  }
                />
                <FieldError message={errors.finalExamPointsEarned} />
              </div>
              <div>
                <label className={labelClass} htmlFor="fg-fe-possible">
                  Final exam points possible
                </label>
                <input
                  id="fg-fe-possible"
                  type="number"
                  step="any"
                  min={0}
                  className={inputClass}
                  value={input.finalExamPointsPossible}
                  placeholder="e.g. 100"
                  onChange={(e) =>
                    onEdit({ finalExamPointsPossible: e.target.value })
                  }
                />
                <FieldError message={errors.finalExamPointsPossible} />
              </div>
            </>
          ) : null}
        </div>
      ) : null}

      {input.mode === 'weighted' ? (
        <div className={`${sectionClass} space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className={`${headingClass} mb-0`}>Assignments</h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className={btnClass}
                disabled={input.assignments.length >= MAX_ASSIGNMENTS}
                onClick={() =>
                  onEdit({ assignments: addAssignment(input.assignments) })
                }
              >
                Add assignment
              </button>
              <button
                type="button"
                className={btnClass}
                onClick={() => onEdit({ assignments: clearAssignments() })}
              >
                Clear assignments
              </button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Enter every graded component once (including the final if it is part
            of the syllabus). Do not also layer a separate final-exam formula on
            top — that would double-count.
          </p>
          {input.assignments.map((row, index) => {
            const rowErr = errors.assignments?.[row.id];
            return (
              <div
                key={row.id}
                className="space-y-2 rounded-lg border border-border/70 bg-white p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-muted-foreground">
                    Assignment {index + 1}
                  </p>
                  <button
                    type="button"
                    className={btnClass}
                    disabled={input.assignments.length <= MIN_ASSIGNMENTS}
                    onClick={() =>
                      onEdit({
                        assignments: removeAssignment(
                          input.assignments,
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
                        assignments: updateAssignment(
                          input.assignments,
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
                    <label className={labelClass} htmlFor={`${row.id}-score`}>
                      Score
                    </label>
                    <input
                      id={`${row.id}-score`}
                      type="number"
                      step="any"
                      min={0}
                      className={inputClass}
                      value={row.score}
                      placeholder="e.g. 85"
                      onChange={(e) =>
                        onEdit({
                          assignments: updateAssignment(
                            input.assignments,
                            row.id,
                            { score: e.target.value },
                          ),
                        })
                      }
                    />
                    <FieldError message={rowErr?.score} />
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`${row.id}-max`}>
                      Maximum
                    </label>
                    <input
                      id={`${row.id}-max`}
                      type="number"
                      step="any"
                      min={0}
                      className={inputClass}
                      value={row.maximum}
                      placeholder="e.g. 100"
                      onChange={(e) =>
                        onEdit({
                          assignments: updateAssignment(
                            input.assignments,
                            row.id,
                            { maximum: e.target.value },
                          ),
                        })
                      }
                    />
                    <FieldError message={rowErr?.maximum} />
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
                        placeholder="e.g. 30"
                        onChange={(e) =>
                          onEdit({
                            assignments: updateAssignment(
                              input.assignments,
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

      <div className={outClass}>
        <h3 className={headingClass}>Results</h3>
        {incomplete && !result ? (
          <p className="text-sm text-muted-foreground">
            Enter valid inputs to see results.
          </p>
        ) : null}
        {result ? (
          <div className="space-y-3">
            <div>
              <p className="text-xs font-medium text-muted-foreground">
                {result.primaryLabel}
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
                {formatFinalGradeResult(result.primaryValue)}%
                {result.letterGrade ? (
                  <span className="ml-2 text-lg font-semibold text-primary">
                    {result.letterGrade}
                  </span>
                ) : null}
              </p>
            </div>
            {result.targetStatus !== 'n/a' ? (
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
            ) : null}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {result.currentGrade != null ? (
                <div>
                  <label className={labelClass}>Current grade</label>
                  <input
                    readOnly
                    className={resultInputClass}
                    value={`${formatFinalGradeResult(result.currentGrade)}%`}
                  />
                </div>
              ) : null}
              {result.examWeight != null ? (
                <div>
                  <label className={labelClass}>Final exam weight</label>
                  <input
                    readOnly
                    className={resultInputClass}
                    value={`${formatFinalGradeResult(result.examWeight)}%`}
                  />
                </div>
              ) : null}
              {result.examScore != null ? (
                <div>
                  <label className={labelClass}>Expected exam score</label>
                  <input
                    readOnly
                    className={resultInputClass}
                    value={`${formatFinalGradeResult(result.examScore)}%`}
                  />
                </div>
              ) : null}
              {result.targetGrade != null ? (
                <div>
                  <label className={labelClass}>Target grade</label>
                  <input
                    readOnly
                    className={resultInputClass}
                    value={`${formatFinalGradeResult(result.targetGrade)}%`}
                  />
                </div>
              ) : null}
              {result.maximumPossibleGrade != null ? (
                <div>
                  <label className={labelClass}>Max if final = 100%</label>
                  <input
                    readOnly
                    className={resultInputClass}
                    value={`${formatFinalGradeResult(result.maximumPossibleGrade)}%`}
                  />
                </div>
              ) : null}
              {result.mode === 'weighted' ? (
                <>
                  <div>
                    <label className={labelClass}>Assignments used</label>
                    <input
                      readOnly
                      className={resultInputClass}
                      value={String(result.assignmentCount)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Completed weight</label>
                    <input
                      readOnly
                      className={resultInputClass}
                      value={`${formatFinalGradeResult(result.totalWeight)}%`}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Remaining weight</label>
                    <input
                      readOnly
                      className={resultInputClass}
                      value={`${formatFinalGradeResult(result.remainingWeight)}%`}
                    />
                  </div>
                </>
              ) : null}
              {result.pointsEarned != null && result.pointsPossible != null ? (
                <>
                  <div>
                    <label className={labelClass}>Points earned</label>
                    <input
                      readOnly
                      className={resultInputClass}
                      value={formatFinalGradeResult(result.pointsEarned)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Points possible</label>
                    <input
                      readOnly
                      className={resultInputClass}
                      value={formatFinalGradeResult(result.pointsPossible)}
                    />
                  </div>
                </>
              ) : null}
            </div>
            {result.weightNote ? (
              <p className="text-xs text-amber-800">{result.weightNote}</p>
            ) : null}
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
