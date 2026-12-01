'use client';

import { AIS_OPTIONS } from './calculation';
import type {
  AisGrade,
  IssFieldErrors,
  IssInput,
  IssResult,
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
  input: IssInput;
  errors: IssFieldErrors;
  result: IssResult | null;
  onChange: (input: IssInput) => void;
}

const REGIONS: { key: keyof IssInput; label: string }[] = [
  { key: 'headNeck', label: 'Head / neck' },
  { key: 'face', label: 'Face' },
  { key: 'chest', label: 'Chest' },
  { key: 'abdomen', label: 'Abdomen' },
  { key: 'extremities', label: 'Extremities' },
  { key: 'external', label: 'External' },
];

export function IssForm({ input, result, onChange }: FormProps) {
  const set = (key: keyof IssInput, value: AisGrade) =>
    onChange({ ...input, [key]: value });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="AIS regions">
        <h3 className="text-sm font-semibold text-accent">
          Worst AIS grade by region
        </h3>
        {REGIONS.map((r) => (
          <div key={r.key}>
            <label className={labelClass} htmlFor={`iss-${r.key}`}>
              {r.label}
            </label>
            <select
              id={`iss-${r.key}`}
              className={selectClass}
              value={input[r.key]}
              onChange={(e) =>
                set(r.key, Number(e.target.value) as AisGrade)
              }
            >
              {AIS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ))}
        <div>
          <label className={labelClass} htmlFor="iss-total">
            Injury Severity Score (ISS)
          </label>
          <div id="iss-total" className={resultBox} aria-live="polite">
            {result ? result.iss : ''}
          </div>
          {result?.maxAis === 6 ? (
            <p className="mt-2 text-xs text-muted-foreground">
              AIS 6 in any region sets ISS to 75.
            </p>
          ) : null}
        </div>
      </section>
    </form>
  );
}
