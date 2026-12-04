'use client';

import { ITEM_LABELS, ITEM_OPTIONS, ITEMS } from './calculation';
import { BergResults } from './BergResults';
import type {
  BergFieldErrors,
  BergInput,
  BergItem,
  BergResult,
  BergSelect,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: BergInput;
  errors: BergFieldErrors;
  result: BergResult | null;
  answeredCount: number;
  onChange: (input: BergInput) => void;
}

export function BergForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const setItem = (key: BergItem, value: BergSelect) => {
    onChange({ ...input, [key]: value });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Select the description that matches the client&apos;s ability for each
        task (0–4). Demonstrate each task and read the option text before
        scoring. Total appears only when all 14 are complete.
      </p>

      {ITEMS.map((key) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`berg-${key}`}>
            {ITEM_LABELS[key]}
          </label>
          <select
            id={`berg-${key}`}
            className={selectClass}
            value={input[key]}
            onChange={(e) => setItem(key, e.target.value as BergSelect)}
          >
            {ITEM_OPTIONS[key].map((o) => (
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

      <BergResults result={result} answeredCount={answeredCount} />
    </div>
  );
}
