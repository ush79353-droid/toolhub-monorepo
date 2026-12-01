'use client';

import {
  EYE_OPTIONS,
  MOTOR_OPTIONS,
  VERBAL_OPTIONS,
} from './calculation';
import type {
  EyeChoice,
  GcsFieldErrors,
  GcsInput,
  GcsResult,
  MotorChoice,
  VerbalChoice,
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
  input: GcsInput;
  errors: GcsFieldErrors;
  result: GcsResult | null;
  onChange: (input: GcsInput) => void;
}

export function GcsForm({ input, result, onChange }: FormProps) {
  const set = (patch: Partial<GcsInput>) => onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="GCS responses">
        <div>
          <label className={labelClass} htmlFor="gcs-eye">
            Eye response
          </label>
          <select
            id="gcs-eye"
            className={selectClass}
            value={input.eye}
            onChange={(e) => set({ eye: e.target.value as EyeChoice })}
          >
            {EYE_OPTIONS.map((o) => (
              <option key={o.value || 'select'} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="gcs-verbal">
            Verbal response
          </label>
          <select
            id="gcs-verbal"
            className={selectClass}
            value={input.verbal}
            onChange={(e) => set({ verbal: e.target.value as VerbalChoice })}
          >
            {VERBAL_OPTIONS.map((o) => (
              <option key={o.value || 'select'} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="gcs-motor">
            Motor response
          </label>
          <select
            id="gcs-motor"
            className={selectClass}
            value={input.motor}
            onChange={(e) => set({ motor: e.target.value as MotorChoice })}
          >
            {MOTOR_OPTIONS.map((o) => (
              <option key={o.value || 'select'} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="gcs-total">
            GCS
          </label>
          <div className="relative">
            <div id="gcs-total" className={resultBox} aria-live="polite">
              {result?.total != null ? result.total : ''}
            </div>
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              pts
            </span>
          </div>
          {result ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Notation: {result.notation}
              {result.severity ? ` — ${result.severity}` : ''}
            </p>
          ) : null}
        </div>
      </section>
    </form>
  );
}
