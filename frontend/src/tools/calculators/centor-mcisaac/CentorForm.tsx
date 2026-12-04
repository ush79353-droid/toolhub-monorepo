'use client';

import type {
  CentorAgeBand,
  CentorFieldErrors,
  CentorInput,
  CentorResult,
  YesNo,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: CentorInput;
  errors: CentorFieldErrors;
  result: CentorResult | null;
  answeredCount: number;
  onChange: (input: CentorInput) => void;
}

const YES_NO: { value: YesNo; label: string }[] = [
  { value: '', label: 'Select' },
  { value: 'yes', label: 'Yes (+1)' },
  { value: 'no', label: 'No (0)' },
];

export function CentorForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Modified Centor (McIsaac) score −1 to 5. Cough is scored for{' '}
        <em>absence</em> of cough. Prediction rule only — not a prescription.
      </p>

      {(
        [
          ['fever', 'Fever ≥ 38 °C (100.4 °F)'],
          ['tonsillarExudate', 'Tonsillar exudates or swelling'],
          ['tenderNodes', 'Tender anterior cervical lymphadenopathy'],
          ['coughAbsent', 'Absence of cough'],
        ] as const
      ).map(([key, label]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`centor-${key}`}>
            {label}
          </label>
          <select
            id={`centor-${key}`}
            className={selectClass}
            value={input[key]}
            onChange={(e) =>
              onChange({ ...input, [key]: e.target.value as YesNo })
            }
          >
            {YES_NO.map((o) => (
              <option key={o.value || 'select'} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      ))}

      <div>
        <label className={labelClass} htmlFor="centor-age">
          Age
        </label>
        <select
          id="centor-age"
          className={selectClass}
          value={input.ageBand}
          onChange={(e) =>
            onChange({
              ...input,
              ageBand: e.target.value as CentorAgeBand,
            })
          }
        >
          <option value="">Select</option>
          <option value="3-14">3–14 years (+1)</option>
          <option value="15-44">15–44 years (0)</option>
          <option value="45+">≥45 years (−1)</option>
        </select>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-center text-accent">
          <p className="text-xs font-medium uppercase tracking-wide opacity-80">
            McIsaac / modified Centor score
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">
            {result.total}
            <span className="text-sm font-medium opacity-70"> points</span>
          </p>
          <p className="mt-1 text-xs leading-relaxed">{result.bandLabel}</p>
          <p className="mt-2 text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          {answeredCount === 0
            ? 'Answer all five criteria to see the McIsaac score (−1 to 5).'
            : `Answered ${answeredCount} of 5 — finish every item for the total.`}
        </p>
      )}
    </div>
  );
}
