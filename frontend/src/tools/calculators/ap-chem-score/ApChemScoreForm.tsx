'use client';

import {
  COMPOSITE_MAX,
  FRQ_MAX,
  GUIDANCE_NOTE,
  LQ_MAX,
  MC_MAX,
  SQ_MAX,
  type ApChemScoreFieldErrors,
  type ApChemScoreInput,
  type ApChemScoreResult,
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
  input: ApChemScoreInput;
  errors: ApChemScoreFieldErrors;
  result: ApChemScoreResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<ApChemScoreInput>) => void;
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

export function ApChemScoreForm({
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
          id="apchem-mc"
          label={`Multiple-choice (0–${MC_MAX})`}
          value={input.multipleChoice}
          min={0}
          max={MC_MAX}
          error={errors.multipleChoice}
          onChange={(v) => onEdit({ multipleChoice: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>Section 2: Free-response</h3>
        <NumberField
          id="apchem-lq1"
          label={`Long question 1 (0–${LQ_MAX})`}
          value={input.lq1}
          min={0}
          max={LQ_MAX}
          error={errors.lq1}
          onChange={(v) => onEdit({ lq1: v })}
        />
        <NumberField
          id="apchem-lq2"
          label={`Long question 2 (0–${LQ_MAX})`}
          value={input.lq2}
          min={0}
          max={LQ_MAX}
          error={errors.lq2}
          onChange={(v) => onEdit({ lq2: v })}
        />
        <NumberField
          id="apchem-lq3"
          label={`Long question 3 (0–${LQ_MAX})`}
          value={input.lq3}
          min={0}
          max={LQ_MAX}
          error={errors.lq3}
          onChange={(v) => onEdit({ lq3: v })}
        />
        <NumberField
          id="apchem-sq1"
          label={`Short question 1 (0–${SQ_MAX})`}
          value={input.sq1}
          min={0}
          max={SQ_MAX}
          error={errors.sq1}
          onChange={(v) => onEdit({ sq1: v })}
        />
        <NumberField
          id="apchem-sq2"
          label={`Short question 2 (0–${SQ_MAX})`}
          value={input.sq2}
          min={0}
          max={SQ_MAX}
          error={errors.sq2}
          onChange={(v) => onEdit({ sq2: v })}
        />
        <NumberField
          id="apchem-sq3"
          label={`Short question 3 (0–${SQ_MAX})`}
          value={input.sq3}
          min={0}
          max={SQ_MAX}
          error={errors.sq3}
          onChange={(v) => onEdit({ sq3: v })}
        />
        <NumberField
          id="apchem-sq4"
          label={`Short question 4 (0–${SQ_MAX})`}
          value={input.sq4}
          min={0}
          max={SQ_MAX}
          error={errors.sq4}
          onChange={(v) => onEdit({ sq4: v })}
        />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className={headingClass}>AP® Chemistry score</h3>
        <div>
          <label className={labelClass} htmlFor="apchem-comp">
            Composite score (0–{COMPOSITE_MAX})
          </label>
          <input
            id="apchem-comp"
            className={resultInputClass}
            readOnly
            value={result ? String(result.composite) : ''}
            placeholder={incomplete ? 'Complete all fields' : ''}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="apchem-ap">
            AP® score (1–5)
          </label>
          <input
            id="apchem-ap"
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
                  {[
                    ['Multiple-choice', `${result.multipleChoice}/${MC_MAX}`],
                    ['Long question 1', `${result.lq1}/${LQ_MAX}`],
                    ['Long question 2', `${result.lq2}/${LQ_MAX}`],
                    ['Long question 3', `${result.lq3}/${LQ_MAX}`],
                    ['Short question 1', `${result.sq1}/${SQ_MAX}`],
                    ['Short question 2', `${result.sq2}/${SQ_MAX}`],
                    ['Short question 3', `${result.sq3}/${SQ_MAX}`],
                    ['Short question 4', `${result.sq4}/${SQ_MAX}`],
                    ['Total free-response', `${result.frqTotal}/${FRQ_MAX}`],
                    [
                      'Composite (weighted)',
                      `${result.composite}/${COMPOSITE_MAX}`,
                    ],
                    ['Estimated AP® score', String(result.apScore)],
                  ].map(([label, value]) => (
                    <tr key={label} className="border-b border-border/70">
                      <td className="py-1.5 pr-2">{label}</td>
                      <td className="py-1.5 tabular-nums">{value}</td>
                    </tr>
                  ))}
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
            Complete multiple-choice and all seven free-response scores to
            estimate a 0–{COMPOSITE_MAX} composite and AP® 1–5.
          </p>
        )}
      </div>
    </div>
  );
}
