'use client';

import { ANSWER_OPTIONS, ITEM_LABELS, ITEMS } from './calculation';
import { FssResults } from './FssResults';
import type {
  FssAnswer,
  FssFieldErrors,
  FssInput,
  FssItem,
  FssResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: FssInput;
  errors: FssFieldErrors;
  result: FssResult | null;
  answeredCount: number;
  onChange: (input: FssInput) => void;
}

export function FssForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const setAnswer = (key: FssItem, value: FssAnswer) => {
    onChange({ ...input, [key]: value });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Rate each statement for the past week (1 = strongly disagree, 7 =
        strongly agree). Mean = sum ÷ 9. Educational only.
      </p>

      {ITEMS.map((key, index) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`fss-${key}`}>
            {index + 1}. {ITEM_LABELS[key]}
          </label>
          <select
            id={`fss-${key}`}
            className={selectClass}
            value={input[key]}
            onChange={(e) => setAnswer(key, e.target.value as FssAnswer)}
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

      <FssResults result={result} answeredCount={answeredCount} />
    </div>
  );
}
