'use client';

import type {
  CodeOrEmpty,
  RevisedTraumaScoreFieldErrors,
  RevisedTraumaScoreInput,
  RevisedTraumaScoreResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: RevisedTraumaScoreInput;
  errors: RevisedTraumaScoreFieldErrors;
  result: RevisedTraumaScoreResult | null;
  onChange: (input: RevisedTraumaScoreInput) => void;
}

const GCS_OPTIONS: { value: CodeOrEmpty; label: string }[] = [
  { value: '', label: 'Select' },
  { value: '4', label: '13–15 (code 4)' },
  { value: '3', label: '9–12 (code 3)' },
  { value: '2', label: '6–8 (code 2)' },
  { value: '1', label: '4–5 (code 1)' },
  { value: '0', label: '3 (code 0)' },
];

const SBP_OPTIONS: { value: CodeOrEmpty; label: string }[] = [
  { value: '', label: 'Select' },
  { value: '4', label: '>89 mmHg (code 4)' },
  { value: '3', label: '76–89 mmHg (code 3)' },
  { value: '2', label: '50–75 mmHg (code 2)' },
  { value: '1', label: '1–49 mmHg (code 1)' },
  { value: '0', label: '0 mmHg / absent (code 0)' },
];

const RR_OPTIONS: { value: CodeOrEmpty; label: string }[] = [
  { value: '', label: 'Select' },
  { value: '4', label: '10–29 /min (code 4)' },
  { value: '3', label: '>29 /min (code 3)' },
  { value: '2', label: '6–9 /min (code 2)' },
  { value: '1', label: '1–5 /min (code 1)' },
  { value: '0', label: '0 /min / apnea (code 0)' },
];

export function RevisedTraumaScoreForm({
  input,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<RevisedTraumaScoreInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Champion Revised Trauma Score (weighted). Educational physiology score —
        not a triage protocol.
      </p>

      <section className={sectionClass} aria-label="RTS inputs">
        <div>
          <label className={labelClass} htmlFor="rts-gcs">
            Glasgow Coma Scale
          </label>
          <select
            id="rts-gcs"
            className={selectClass}
            value={input.gcsCode}
            onChange={(e) =>
              set({ gcsCode: e.target.value as CodeOrEmpty })
            }
          >
            {GCS_OPTIONS.map((o) => (
              <option key={o.label} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">pts (coded 0–4)</p>
        </div>

        <div>
          <label className={labelClass} htmlFor="rts-sbp">
            Systolic Blood Pressure
          </label>
          <select
            id="rts-sbp"
            className={selectClass}
            value={input.sbpCode}
            onChange={(e) =>
              set({ sbpCode: e.target.value as CodeOrEmpty })
            }
          >
            {SBP_OPTIONS.map((o) => (
              <option key={o.label} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">mmHg (coded 0–4)</p>
        </div>

        <div>
          <label className={labelClass} htmlFor="rts-rr">
            Respiratory Rate
          </label>
          <select
            id="rts-rr"
            className={selectClass}
            value={input.rrCode}
            onChange={(e) =>
              set({ rrCode: e.target.value as CodeOrEmpty })
            }
          >
            {RR_OPTIONS.map((o) => (
              <option key={o.label} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">/min (coded 0–4)</p>
        </div>

        <div>
          <p className={labelClass}>Revised Trauma Score</p>
          <div className={resultBox} aria-live="polite">
            {result ? String(result.weightedRts) : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Weighted RTS (pictured). Triage RTS sum = {result.triageRts}/12.{' '}
              {result.formulaNote}
            </p>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">
              Select all three coded categories.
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
