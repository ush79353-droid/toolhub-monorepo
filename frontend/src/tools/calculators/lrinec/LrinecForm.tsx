'use client';

import type {
  CrBand,
  CrpBand,
  GlucoseBand,
  HbBand,
  LrinecFieldErrors,
  LrinecInput,
  LrinecResult,
  NaBand,
  WbcBand,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: LrinecInput;
  errors: LrinecFieldErrors;
  result: LrinecResult | null;
  onChange: (input: LrinecInput) => void;
}

function Radios<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="space-y-2">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex cursor-pointer items-start gap-2 text-sm"
          >
            <input
              type="radio"
              name={name}
              className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function LrinecForm({ input, result, onChange }: FormProps) {
  const set = (patch: Partial<LrinecInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational LRINEC score. Limited rule-out sensitivity — not a surgical
        decision alone.
      </p>

      <section className={sectionClass} aria-label="LRINEC labs">
        <Radios
          name="lr-crp"
          legend="C-reactive protein (mg/L)"
          value={input.crp}
          onChange={(v) => set({ crp: v as CrpBand })}
          options={[
            { value: 'lt150', label: '< 150 (0 pts)' },
            { value: 'ge150', label: '≥ 150 (4 pts)' },
          ]}
        />
        <Radios
          name="lr-wbc"
          legend="White blood cell count (×10⁹/L)"
          value={input.wbc}
          onChange={(v) => set({ wbc: v as WbcBand })}
          options={[
            { value: 'lt15', label: '< 15 (0 pts)' },
            { value: '15to25', label: '15–25 (1 pt)' },
            { value: 'gt25', label: '> 25 (2 pts)' },
          ]}
        />
        <Radios
          name="lr-hb"
          legend="Hemoglobin (g/dL)"
          value={input.hemoglobin}
          onChange={(v) => set({ hemoglobin: v as HbBand })}
          options={[
            { value: 'gt135', label: '> 13.5 (0 pts)' },
            { value: '11to135', label: '11–13.5 (1 pt)' },
            { value: 'lt11', label: '< 11 (2 pts)' },
          ]}
        />
        <Radios
          name="lr-na"
          legend="Sodium (mmol/L)"
          value={input.sodium}
          onChange={(v) => set({ sodium: v as NaBand })}
          options={[
            { value: 'ge135', label: '≥ 135 (0 pts)' },
            { value: 'lt135', label: '< 135 (2 pts)' },
          ]}
        />
        <Radios
          name="lr-cr"
          legend="Creatinine (mg/dL)"
          value={input.creatinine}
          onChange={(v) => set({ creatinine: v as CrBand })}
          options={[
            { value: 'le16', label: '≤ 1.6 (0 pts)' },
            { value: 'gt16', label: '> 1.6 (2 pts)' },
          ]}
        />
        <Radios
          name="lr-glu"
          legend="Glucose (mg/dL)"
          value={input.glucose}
          onChange={(v) => set({ glucose: v as GlucoseBand })}
          options={[
            { value: 'le180', label: '≤ 180 (0 pts)' },
            { value: 'gt180', label: '> 180 (1 pt)' },
          ]}
        />
        <div>
          <label className={labelClass} htmlFor="lr-total">
            LRINEC score
          </label>
          <div id="lr-total" className={resultBox} aria-live="polite">
            {result ? result.totalScore : ''}
          </div>
          {result ? (
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {result.interpretation}
            </p>
          ) : null}
        </div>
      </section>
    </form>
  );
}
