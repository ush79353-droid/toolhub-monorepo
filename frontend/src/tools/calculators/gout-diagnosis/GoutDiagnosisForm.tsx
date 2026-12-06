'use client';

import type {
  GoutDiagnosisFieldErrors,
  GoutDiagnosisInput,
  GoutDiagnosisResult,
  PatientSex,
  YesNo,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultShell =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface Props {
  input: GoutDiagnosisInput;
  errors: GoutDiagnosisFieldErrors;
  result: GoutDiagnosisResult | null;
  onChange: (input: GoutDiagnosisInput) => void;
}

function YesNoRow({
  legend,
  name,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  value: YesNo;
  onChange: (v: YesNo) => void;
}) {
  return (
    <div>
      <div className={labelClass}>{legend}</div>
      <div className="flex flex-wrap gap-4" role="radiogroup" aria-label={legend}>
        {(
          [
            ['yes', 'Yes'],
            ['no', 'No'],
          ] as const
        ).map(([v, label]) => (
          <label key={v} className="flex items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name={name}
              checked={value === v}
              onChange={() => onChange(v)}
            />
            {label}
          </label>
        ))}
      </div>
    </div>
  );
}

export function GoutDiagnosisForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<GoutDiagnosisInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Janssens clinical gout score for educational likelihood grouping in acute
        monoarthritis — not a diagnosis and not emergency triage. Nothing is
        preselected; your answers stay in this browser session only.
      </p>

      <section className={sectionClass} aria-label="Gout diagnosis inputs">
        <div>
          <div className={labelClass}>Sex of the patient</div>
          <div
            className="flex flex-wrap gap-4"
            role="radiogroup"
            aria-label="Sex of the patient"
          >
            {(
              [
                ['male', 'Male (+2)'],
                ['female', 'Female (0)'],
              ] as const
            ).map(([v, label]) => (
              <label
                key={v}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="gout-sex"
                  checked={input.sex === v}
                  onChange={() => set({ sex: v as PatientSex })}
                />
                {label}
              </label>
            ))}
          </div>
        </div>

        <YesNoRow
          legend="Previous patient-reported arthritis attack (+2)"
          name="gout-prior-attack"
          value={input.previousArthritisAttack}
          onChange={(previousArthritisAttack) => set({ previousArthritisAttack })}
        />
        <YesNoRow
          legend="Symptom onset within one day (+0.5)"
          name="gout-onset"
          value={input.onsetWithinOneDay}
          onChange={(onsetWithinOneDay) => set({ onsetWithinOneDay })}
        />
        <YesNoRow
          legend="Joint redness (+1)"
          name="gout-redness"
          value={input.jointRedness}
          onChange={(jointRedness) => set({ jointRedness })}
        />
        <YesNoRow
          legend="First metatarsophalangeal joint involved (+2.5)"
          name="gout-mtp"
          value={input.firstMtpInvolved}
          onChange={(firstMtpInvolved) => set({ firstMtpInvolved })}
        />
        <YesNoRow
          legend="Hypertension or at least one cardiovascular disease (+1.5)"
          name="gout-cvd"
          value={input.hypertensionOrCvd}
          onChange={(hypertensionOrCvd) => set({ hypertensionOrCvd })}
        />
        <YesNoRow
          legend="Serum uric acid >5.88 mg/dL (0.35 mmol/L) (+3.5)"
          name="gout-urate"
          value={input.serumUricAcidAboveThreshold}
          onChange={(serumUricAcidAboveThreshold) =>
            set({ serumUricAcidAboveThreshold })
          }
        />

        {errors.form ? (
          <p className="text-xs text-rose-600" role="alert">
            {errors.form}
          </p>
        ) : null}

        <div>
          <div className={labelClass}>Clinical score</div>
          <div className={resultShell} aria-live="polite">
            {result != null ? result.formattedScore : '—'}
          </div>
        </div>

        {result ? (
          <div
            className="rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm leading-relaxed text-accent"
            aria-live="polite"
          >
            <p className="font-medium">{result.bandLabel}</p>
            <p className="mt-1 text-foreground/90">{result.interpretation}</p>
            <p className="mt-2 text-xs text-muted-foreground">{result.disclaimer}</p>
          </div>
        ) : null}
      </section>
    </form>
  );
}