'use client';

import {
  COMPOSITE_MAX,
  ESSAY_MAX,
  FRQ_MAX,
  GUIDANCE_NOTE,
  MC_MAX,
  RUBRIC_TIP,
  type ApLangScoreFieldErrors,
  type ApLangScoreInput,
  type ApLangScoreResult,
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
  input: ApLangScoreInput;
  errors: ApLangScoreFieldErrors;
  result: ApLangScoreResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<ApLangScoreInput>) => void;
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
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  min: number;
  max: number;
  error?: string;
  tip?: string;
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
      <FieldError message={error} />
    </div>
  );
}

export function ApLangScoreForm({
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
        <h3 className={headingClass}>Section 1: Multiple-choice</h3>
        <NumberField
          id="aplang-reading"
          label={`Reading (0–${MC_MAX})`}
          value={input.reading}
          min={0}
          max={MC_MAX}
          error={errors.reading}
          onChange={(v) => onEdit({ reading: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Section 2: Free response</h3>
        <p className="text-xs text-muted-foreground">{RUBRIC_TIP}</p>
        <NumberField
          id="aplang-syn"
          label={`Question 1 – Synthesis (0–${ESSAY_MAX})`}
          value={input.synthesis}
          min={0}
          max={ESSAY_MAX}
          tip={RUBRIC_TIP}
          error={errors.synthesis}
          onChange={(v) => onEdit({ synthesis: v })}
        />
        <NumberField
          id="aplang-rhe"
          label={`Question 2 – Rhetorical (0–${ESSAY_MAX})`}
          value={input.rhetorical}
          min={0}
          max={ESSAY_MAX}
          tip={RUBRIC_TIP}
          error={errors.rhetorical}
          onChange={(v) => onEdit({ rhetorical: v })}
        />
        <NumberField
          id="aplang-arg"
          label={`Question 3 – Argument (0–${ESSAY_MAX})`}
          value={input.argument}
          min={0}
          max={ESSAY_MAX}
          tip={RUBRIC_TIP}
          error={errors.argument}
          onChange={(v) => onEdit({ argument: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>
          AP® English Language and Composition Score
        </h3>
        <div>
          <label className={labelClass} htmlFor="aplang-comp">
            Composite score (0–{COMPOSITE_MAX})
          </label>
          <input
            id="aplang-comp"
            className={resultInputClass}
            readOnly
            value={result ? String(result.composite) : ''}
            placeholder={incomplete ? 'Complete all fields' : ''}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="aplang-ap">
            AP® score (1–5)
          </label>
          <input
            id="aplang-ap"
            className={resultInputClass}
            readOnly
            value={result ? String(result.apScore) : ''}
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
                AP® · composite {result.composite}/{COMPOSITE_MAX}
              </span>
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[18rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-1.5 pr-2 font-semibold">Component</th>
                    <th className="py-1.5 pr-2 font-semibold">Max</th>
                    <th className="py-1.5 font-semibold">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Reading', MC_MAX, result.reading],
                    ['Synthesis essay', ESSAY_MAX, result.synthesis],
                    ['Rhetorical analysis essay', ESSAY_MAX, result.rhetorical],
                    ['Argument essay', ESSAY_MAX, result.argument],
                    ['Total free-response', FRQ_MAX, result.frqTotal],
                    ['Composite score', COMPOSITE_MAX, result.composite],
                    ['Estimated AP® score', 5, result.apScore],
                  ].map(([label, max, score]) => (
                    <tr key={String(label)} className="border-b border-border/70">
                      <td className="py-1.5 pr-2">{label}</td>
                      <td className="py-1.5 pr-2 tabular-nums">{max}</td>
                      <td className="py-1.5 tabular-nums">{score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground">
              Weighted MC {result.mcWeighted.toFixed(2)} (45%) + FRQ{' '}
              {result.frqWeighted.toFixed(2)} (55%) → {result.composite}
            </p>
            <p className="text-xs text-muted-foreground">
              {result.interpretation}
            </p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Complete Reading and all three essay scores to estimate a 0–
            {COMPOSITE_MAX} composite and AP® 1–5.
          </p>
        )}
      </div>
    </div>
  );
}
