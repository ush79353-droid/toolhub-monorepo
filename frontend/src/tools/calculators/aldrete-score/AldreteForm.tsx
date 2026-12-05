'use client';

import {
  CATEGORIES,
  CATEGORY_LABELS,
  CATEGORY_OPTIONS,
} from './calculation';
import { AldreteResults } from './AldreteResults';
import type {
  AldreteCategory,
  AldreteFieldErrors,
  AldreteInput,
  AldreteResult,
  AldreteSelect,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: AldreteInput;
  errors: AldreteFieldErrors;
  result: AldreteResult | null;
  answeredCount: number;
  onChange: (input: AldreteInput) => void;
}

export function AldreteForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const setCategory = (key: AldreteCategory, value: AldreteSelect) => {
    onChange({ ...input, [key]: value });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Original Aldrete 1970 color-based form (not SpO₂-modified). Each
        category is 0–2; total max 10. Educational recovery assessment only.
      </p>

      {CATEGORIES.map((key) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`aldrete-${key}`}>
            {CATEGORY_LABELS[key]}
          </label>
          <select
            id={`aldrete-${key}`}
            className={selectClass}
            value={input[key]}
            onChange={(e) =>
              setCategory(key, e.target.value as AldreteSelect)
            }
          >
            {CATEGORY_OPTIONS[key].map((o) => (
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

      <AldreteResults result={result} answeredCount={answeredCount} />
    </div>
  );
}
