'use client';

import {
  CARDIOVASCULAR_OPTIONS,
  CNS_OPTIONS,
  COAGULATION_OPTIONS,
  LIVER_OPTIONS,
  RENAL_OPTIONS,
  RESPIRATORY_OPTIONS,
  type SofaScoreFieldErrors,
  type SofaScoreInput,
  type SofaScoreResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: SofaScoreInput;
  errors: SofaScoreFieldErrors;
  result: SofaScoreResult | null;
  onChange: (input: SofaScoreInput) => void;
}

export function SofaScoreForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<SofaScoreInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational original SOFA (Vincent et al.). Not a substitute for
        clinical ICU assessment.
      </p>

      <section className={sectionClass} aria-label="SOFA domains">
        <div>
          <label className={labelClass} htmlFor="sofa-resp">
            Respiratory system: PaO₂/FiO₂
          </label>
          <select
            id="sofa-resp"
            className={selectClass}
            value={input.respiratory}
            onChange={(e) => set({ respiratory: e.target.value })}
          >
            <option value="">Select</option>
            {RESPIRATORY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errors.respiratory ? (
            <p className="mt-1 text-xs text-destructive">{errors.respiratory}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sofa-coag">
            Coagulation: Platelets
          </label>
          <select
            id="sofa-coag"
            className={selectClass}
            value={input.coagulation}
            onChange={(e) => set({ coagulation: e.target.value })}
          >
            <option value="">Select</option>
            {COAGULATION_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errors.coagulation ? (
            <p className="mt-1 text-xs text-destructive">{errors.coagulation}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sofa-liver">
            Liver: Bilirubin
          </label>
          <select
            id="sofa-liver"
            className={selectClass}
            value={input.liver}
            onChange={(e) => set({ liver: e.target.value })}
          >
            <option value="">Select</option>
            {LIVER_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errors.liver ? (
            <p className="mt-1 text-xs text-destructive">{errors.liver}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sofa-cv">
            Cardiovascular system
          </label>
          <select
            id="sofa-cv"
            className={selectClass}
            value={input.cardiovascular}
            onChange={(e) => set({ cardiovascular: e.target.value })}
          >
            <option value="">Select</option>
            {CARDIOVASCULAR_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errors.cardiovascular ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.cardiovascular}
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sofa-cns">
            Central nervous system: Glasgow Coma Scale score
          </label>
          <select
            id="sofa-cns"
            className={selectClass}
            value={input.cns}
            onChange={(e) => set({ cns: e.target.value })}
          >
            <option value="">Select</option>
            {CNS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errors.cns ? (
            <p className="mt-1 text-xs text-destructive">{errors.cns}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="sofa-renal">
            Kidneys: Creatinine level / Urine output
          </label>
          <select
            id="sofa-renal"
            className={selectClass}
            value={input.renal}
            onChange={(e) => set({ renal: e.target.value })}
          >
            <option value="">Select</option>
            {RENAL_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          {errors.renal ? (
            <p className="mt-1 text-xs text-destructive">{errors.renal}</p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="SOFA total">
        <p className={labelClass}>Total SOFA score</p>
        <div className={resultBox}>
          {result ? `${result.total} points` : '—'}
        </div>
        <p className="text-xs text-muted-foreground">
          Check published mortality tables associated with SOFA totals. Domain
          points: R {result?.respiratory ?? '—'} · C{' '}
          {result?.coagulation ?? '—'} · L {result?.liver ?? '—'} · CV{' '}
          {result?.cardiovascular ?? '—'} · CNS {result?.cns ?? '—'} · K{' '}
          {result?.renal ?? '—'}
        </p>
      </section>

      {errors.form ? (
        <p className="text-xs text-destructive">{errors.form}</p>
      ) : null}
    </form>
  );
}
