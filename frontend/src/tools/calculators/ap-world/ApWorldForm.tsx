'use client';

import {
  COMPOSITE_MAX,
  DBQ_MAX,
  DBQ_TIP,
  GUIDANCE_NOTE,
  LEQ_MAX,
  LEQ_TIP,
  MCQ_MAX,
  MCQ_TIP,
  RESULT_DISCLAIMER,
  SAQ_MAX,
  SAQ_TOTAL_MAX,
  type ApWorldFieldErrors,
  type ApWorldInput,
  type ApWorldResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';

interface Props {
  input: ApWorldInput;
  errors: ApWorldFieldErrors;
  result: ApWorldResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<ApWorldInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function NumberField({
  id,
  label,
  value,
  min,
  max,
  error,
  tip,
  hint,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  min: number;
  max: number;
  error?: string;
  tip?: string;
  hint?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id} title={tip}>
        {label}
        {tip ? (
          <span
            className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-border text-[10px] text-muted-foreground"
            title={tip}
            aria-label={tip}
          >
            i
          </span>
        ) : null}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={1}
        className={inputClass}
        value={value}
        placeholder="Enter score"
        onChange={(e) => onChange(e.target.value)}
      />
      {hint ? (
        <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
      ) : null}
      <FieldError message={error} />
    </div>
  );
}

export function ApWorldForm({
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

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Section I</h3>
        <NumberField
          id="apworld-mcq"
          label={`Multiple-choice (0–${MCQ_MAX})`}
          value={input.mcq}
          min={0}
          max={MCQ_MAX}
          tip={MCQ_TIP}
          hint={MCQ_TIP}
          error={errors.mcq}
          onChange={(v) => onEdit({ mcq: v })}
        />
        <NumberField
          id="apworld-saq1"
          label={`Short-answer question 1 (0–${SAQ_MAX})`}
          value={input.saq1}
          min={0}
          max={SAQ_MAX}
          error={errors.saq1}
          onChange={(v) => onEdit({ saq1: v })}
        />
        <NumberField
          id="apworld-saq2"
          label={`Short-answer question 2 (0–${SAQ_MAX})`}
          value={input.saq2}
          min={0}
          max={SAQ_MAX}
          error={errors.saq2}
          onChange={(v) => onEdit({ saq2: v })}
        />
        <NumberField
          id="apworld-saq3"
          label={`Short-answer question 3 (0–${SAQ_MAX})`}
          value={input.saq3}
          min={0}
          max={SAQ_MAX}
          error={errors.saq3}
          onChange={(v) => onEdit({ saq3: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Section II</h3>
        <NumberField
          id="apworld-dbq"
          label={`Document-based question (0–${DBQ_MAX})`}
          value={input.dbq}
          min={0}
          max={DBQ_MAX}
          tip={DBQ_TIP}
          hint={DBQ_TIP}
          error={errors.dbq}
          onChange={(v) => onEdit({ dbq: v })}
        />
        <NumberField
          id="apworld-leq"
          label={`Long essay question (0–${LEQ_MAX})`}
          value={input.leq}
          min={0}
          max={LEQ_MAX}
          tip={LEQ_TIP}
          hint={LEQ_TIP}
          error={errors.leq}
          onChange={(v) => onEdit({ leq: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>AP® World History Score</h3>
        <div>
          <label className={labelClass} htmlFor="apworld-comp">
            Composite score (0–{COMPOSITE_MAX})
          </label>
          <input
            id="apworld-comp"
            className={resultInputClass}
            readOnly
            value={result ? `${result.compositeDisplay} / ${COMPOSITE_MAX}` : ''}
            placeholder={incomplete ? 'Complete all fields' : ''}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="apworld-ap">
            AP score (1–5)
          </label>
          <input
            id="apworld-ap"
            className={resultInputClass}
            readOnly
            value={
              result
                ? `${result.apScore} — ${result.qualification}`
                : ''
            }
            placeholder={incomplete ? 'Complete all fields' : ''}
          />
        </div>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Score breakdown</h3>
        {result ? (
          <div className="mt-3 space-y-3 text-sm text-accent">
            <p className="text-3xl font-semibold tabular-nums">
              {result.apScore}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                AP® · composite {result.compositeDisplay}/{COMPOSITE_MAX}
              </span>
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[20rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-1.5 pr-2 font-semibold">Section</th>
                    <th className="py-1.5 pr-2 font-semibold">Raw</th>
                    <th className="py-1.5 font-semibold">Weighted</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    [
                      'Multiple-choice',
                      `${result.mcq}/${MCQ_MAX}`,
                      result.mcqContribution.toFixed(2),
                    ],
                    [
                      'Short-answer',
                      `${result.saqTotal}/${SAQ_TOTAL_MAX}`,
                      result.saqContribution.toFixed(2),
                    ],
                    [
                      'DBQ',
                      `${result.dbq}/${DBQ_MAX}`,
                      result.dbqContribution.toFixed(2),
                    ],
                    [
                      'LEQ',
                      `${result.leq}/${LEQ_MAX}`,
                      result.leqContribution.toFixed(2),
                    ],
                    [
                      'Total raw points',
                      `${result.totalRawPoints}/${result.totalRawMax}`,
                      '—',
                    ],
                    [
                      'Overall %',
                      '—',
                      `${result.overallPercent.toFixed(2)}%`,
                    ],
                  ].map(([label, raw, weighted]) => (
                    <tr key={String(label)} className="border-b border-border/70">
                      <td className="py-1.5 pr-2">{label}</td>
                      <td className="py-1.5 pr-2 tabular-nums">{raw}</td>
                      <td className="py-1.5 tabular-nums">{weighted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground">
              {result.interpretation}
            </p>
            <p className="text-xs text-muted-foreground">{RESULT_DISCLAIMER}</p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Complete Section I and Section II scores to estimate a 0–
            {COMPOSITE_MAX} composite and AP® 1–5.
          </p>
        )}
      </div>
    </div>
  );
}
