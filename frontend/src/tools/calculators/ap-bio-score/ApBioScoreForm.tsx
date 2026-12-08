'use client';

import {
  COMPOSITE_MAX,
  FRQ_MAX,
  GUIDANCE_NOTE,
  MC_MAX,
  Q1_MAX,
  Q2_MAX,
  Q3_MAX,
  Q4_MAX,
  Q5_MAX,
  type ApBioScoreFieldErrors,
  type ApBioScoreInput,
  type ApBioScoreResult,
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
  input: ApBioScoreInput;
  errors: ApBioScoreFieldErrors;
  result: ApBioScoreResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<ApBioScoreInput>) => void;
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
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  min: number;
  max: number;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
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

export function ApBioScoreForm({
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
        <h3 className={headingClass}>Multiple-choice</h3>
        <NumberField
          id="apbio-mc"
          label={`Multiple-choice (0–${MC_MAX})`}
          value={input.multipleChoice}
          min={0}
          max={MC_MAX}
          error={errors.multipleChoice}
          onChange={(v) => onEdit({ multipleChoice: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Free-response</h3>
        <NumberField
          id="apbio-q1"
          label={`Q1 – Experimental analysis (0–${Q1_MAX})`}
          value={input.q1}
          min={0}
          max={Q1_MAX}
          error={errors.q1}
          onChange={(v) => onEdit({ q1: v })}
        />
        <NumberField
          id="apbio-q2"
          label={`Q2 – Experimental analysis + graphing (0–${Q2_MAX})`}
          value={input.q2}
          min={0}
          max={Q2_MAX}
          error={errors.q2}
          onChange={(v) => onEdit({ q2: v })}
        />
        <NumberField
          id="apbio-q3"
          label={`Q3 – Scientific investigation (0–${Q3_MAX})`}
          value={input.q3}
          min={0}
          max={Q3_MAX}
          error={errors.q3}
          onChange={(v) => onEdit({ q3: v })}
        />
        <NumberField
          id="apbio-q4"
          label={`Q4 – Conceptual analysis (0–${Q4_MAX})`}
          value={input.q4}
          min={0}
          max={Q4_MAX}
          error={errors.q4}
          onChange={(v) => onEdit({ q4: v })}
        />
        <NumberField
          id="apbio-q5"
          label={`Q5 – Model/visual analysis (0–${Q5_MAX})`}
          value={input.q5}
          min={0}
          max={Q5_MAX}
          error={errors.q5}
          onChange={(v) => onEdit({ q5: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>AP® Biology score</h3>
        <div>
          <label className={labelClass} htmlFor="apbio-comp">
            Composite score (0–{COMPOSITE_MAX})
          </label>
          <input
            id="apbio-comp"
            className={resultInputClass}
            readOnly
            value={result ? String(result.composite) : ''}
            placeholder={incomplete ? 'Complete all fields' : ''}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="apbio-ap">
            AP® score (1–5)
          </label>
          <input
            id="apbio-ap"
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
              <table className="w-full min-w-[16rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-1.5 pr-2 font-semibold">Component</th>
                    <th className="py-1.5 font-semibold">Score</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/70">
                    <td className="py-1.5 pr-2">Multiple-choice</td>
                    <td className="py-1.5 tabular-nums">
                      {result.multipleChoice}/{MC_MAX}
                    </td>
                  </tr>
                  <tr className="border-b border-border/70">
                    <td className="py-1.5 pr-2">Q1</td>
                    <td className="py-1.5 tabular-nums">
                      {result.q1}/{Q1_MAX}
                    </td>
                  </tr>
                  <tr className="border-b border-border/70">
                    <td className="py-1.5 pr-2">Q2</td>
                    <td className="py-1.5 tabular-nums">
                      {result.q2}/{Q2_MAX}
                    </td>
                  </tr>
                  <tr className="border-b border-border/70">
                    <td className="py-1.5 pr-2">Q3</td>
                    <td className="py-1.5 tabular-nums">
                      {result.q3}/{Q3_MAX}
                    </td>
                  </tr>
                  <tr className="border-b border-border/70">
                    <td className="py-1.5 pr-2">Q4</td>
                    <td className="py-1.5 tabular-nums">
                      {result.q4}/{Q4_MAX}
                    </td>
                  </tr>
                  <tr className="border-b border-border/70">
                    <td className="py-1.5 pr-2">Q5</td>
                    <td className="py-1.5 tabular-nums">
                      {result.q5}/{Q5_MAX}
                    </td>
                  </tr>
                  <tr className="border-b border-border/70">
                    <td className="py-1.5 pr-2">Total free-response</td>
                    <td className="py-1.5 tabular-nums">
                      {result.frqTotal}/{FRQ_MAX}
                    </td>
                  </tr>
                  <tr className="border-b border-border/70">
                    <td className="py-1.5 pr-2">Composite (weighted)</td>
                    <td className="py-1.5 tabular-nums">
                      {result.composite}/{COMPOSITE_MAX}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-1.5 pr-2">Estimated AP® score</td>
                    <td className="py-1.5 tabular-nums">{result.apScore}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground">
              Weighted MC {result.mcWeighted.toFixed(2)} + FRQ{' '}
              {result.frqWeighted.toFixed(2)} → {result.composite}
            </p>
            <p className="text-xs text-muted-foreground">
              {result.interpretation}
            </p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Complete multiple-choice and all five free-response scores to
            estimate a 0–{COMPOSITE_MAX} composite and AP® 1–5.
          </p>
        )}
      </div>
    </div>
  );
}
