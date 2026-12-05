'use client';

import {
  ANSWER_OPTIONS,
  MANEUVER_LABELS,
  MANEUVERS,
} from './calculation';
import { BeightonResults } from './BeightonResults';
import type {
  BeightonAnswer,
  BeightonFieldErrors,
  BeightonInput,
  BeightonManeuver,
  BeightonResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: BeightonInput;
  errors: BeightonFieldErrors;
  result: BeightonResult | null;
  answeredCount: number;
  onChange: (input: BeightonInput) => void;
}

export function BeightonForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const setAnswer = (key: BeightonManeuver, value: BeightonAnswer) => {
    onChange({ ...input, [key]: value });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Nine binary maneuvers (1 point each when Yes). Select remains unanswered
        until you choose Yes or No — distinct from No.
      </p>

      {MANEUVERS.map((key) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`beighton-${key}`}>
            {MANEUVER_LABELS[key]}
          </label>
          <select
            id={`beighton-${key}`}
            className={selectClass}
            value={input[key]}
            onChange={(e) =>
              setAnswer(key, e.target.value as BeightonAnswer)
            }
          >
            {ANSWER_OPTIONS.map((o) => (
              <option key={o.value || 'select'} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      ))}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <BeightonResults result={result} answeredCount={answeredCount} />
    </div>
  );
}
