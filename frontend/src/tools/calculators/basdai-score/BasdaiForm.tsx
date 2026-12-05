'use client';

import {
  QUESTION_LABELS,
  QUESTIONS,
  SCORE_OPTIONS,
} from './calculation';
import { BasdaiResults } from './BasdaiResults';
import type {
  BasdaiFieldErrors,
  BasdaiInput,
  BasdaiQuestion,
  BasdaiResult,
  BasdaiSelect,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: BasdaiInput;
  errors: BasdaiFieldErrors;
  result: BasdaiResult | null;
  answeredCount: number;
  onChange: (input: BasdaiInput) => void;
}

export function BasdaiForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const setQ = (key: BasdaiQuestion, value: BasdaiSelect) => {
    onChange({ ...input, [key]: value });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Answer each question for the past week on a 0–10 scale (none → very
        severe). Q5 and Q6 (morning stiffness) are averaged in the formula.
      </p>

      {QUESTIONS.map((key) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`basdai-${key}`}>
            {QUESTION_LABELS[key]}
          </label>
          <select
            id={`basdai-${key}`}
            className={selectClass}
            value={input[key]}
            onChange={(e) => setQ(key, e.target.value as BasdaiSelect)}
          >
            {SCORE_OPTIONS.map((o) => (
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

      <BasdaiResults result={result} answeredCount={answeredCount} />
    </div>
  );
}
