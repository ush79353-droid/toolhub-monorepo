'use client';

import { ANSWER_OPTIONS, ITEM_LABELS, ITEMS } from './calculation';
import { EpworthResults } from './EpworthResults';
import type {
  EpworthAnswer,
  EpworthFieldErrors,
  EpworthInput,
  EpworthItem,
  EpworthResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: EpworthInput;
  errors: EpworthFieldErrors;
  result: EpworthResult | null;
  answeredCount: number;
  onChange: (input: EpworthInput) => void;
}

export function EpworthForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const setAnswer = (key: EpworthItem, value: EpworthAnswer) => {
    onChange({ ...input, [key]: value });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        How likely are you to doze or fall asleep in these situations? Score
        Never (0) to High (3). Total appears only when all eight are answered.
        Adult ESS — educational screening only.
      </p>

      {ITEMS.map((key) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`epworth-${key}`}>
            {ITEM_LABELS[key]}
          </label>
          <select
            id={`epworth-${key}`}
            className={selectClass}
            value={input[key]}
            onChange={(e) =>
              setAnswer(key, e.target.value as EpworthAnswer)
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

      <EpworthResults result={result} answeredCount={answeredCount} />
    </div>
  );
}
