'use client';

import type {
  QsofaScoreFieldErrors,
  QsofaScoreInput,
  QsofaScoreResult,
  TriState,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: QsofaScoreInput;
  errors: QsofaScoreFieldErrors;
  result: QsofaScoreResult | null;
  onChange: (input: QsofaScoreInput) => void;
}

function RadioPair({
  name,
  legend,
  yesLabel,
  noLabel,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  yesLabel: string;
  noLabel: string;
  value: TriState;
  onChange: (v: TriState) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:gap-6">
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="radio"
            name={name}
            checked={value === 'yes'}
            onChange={() => onChange('yes')}
          />
          {yesLabel}
        </label>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="radio"
            name={name}
            checked={value === 'no'}
            onChange={() => onChange('no')}
          />
          {noLabel}
        </label>
      </div>
    </fieldset>
  );
}

export function QsofaScoreForm({ input, result, onChange }: FormProps) {
  const set = (patch: Partial<QsofaScoreInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Sepsis-3 qSOFA bedside screen for non-ICU infection risk. Not a sepsis
        diagnosis.
      </p>

      <section className={sectionClass} aria-label="qSOFA criteria">
        <RadioPair
          name="qsofa-gcs"
          legend="Glasgow Coma Scale (GCS) score"
          yesLabel="< 15 pts"
          noLabel="15 pts"
          value={input.gcsAltered}
          onChange={(gcsAltered) => set({ gcsAltered })}
        />
        <RadioPair
          name="qsofa-rr"
          legend="Respiratory rate (RR)"
          yesLabel="≥ 22 breaths per minute"
          noLabel="< 22 breaths per minute"
          value={input.rrHigh}
          onChange={(rrHigh) => set({ rrHigh })}
        />
        <RadioPair
          name="qsofa-sbp"
          legend="Systolic blood pressure (SBP)"
          yesLabel="≤ 100 mmHg"
          noLabel="> 100 mmHg"
          value={input.sbpLow}
          onChange={(sbpLow) => set({ sbpLow })}
        />

        <div>
          <p className={labelClass}>qSOFA score</p>
          <div className={resultBox} aria-live="polite">
            {result ? `${result.score} pts` : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {result.interpretation}
            </p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Answer all three criteria to score.
            </p>
          )}
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        ) : null}
      </section>
    </form>
  );
}
