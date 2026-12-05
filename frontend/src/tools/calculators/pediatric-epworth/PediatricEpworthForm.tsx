'use client';

import { ANSWER_OPTIONS, ITEM_LABELS, ITEMS } from './calculation';
import { PediatricEpworthResults } from './PediatricEpworthResults';
import type {
  PediatricEpworthAnswer,
  PediatricEpworthFieldErrors,
  PediatricEpworthInput,
  PediatricEpworthItem,
  PediatricEpworthResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: PediatricEpworthInput;
  errors: PediatricEpworthFieldErrors;
  result: PediatricEpworthResult | null;
  answeredCount: number;
  onChange: (input: PediatricEpworthInput) => void;
}

export function PediatricEpworthForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const setAnswer = (
    key: PediatricEpworthItem,
    value: PediatricEpworthAnswer,
  ) => {
    onChange({ ...input, [key]: value });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        ESS-CHAD: chance of dozing in eight child/adolescent situations (Never
        0 – High 3). Educational screening only — not the adult ESS.
      </p>

      {ITEMS.map((key) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`pess-${key}`}>
            {ITEM_LABELS[key]}
          </label>
          <select
            id={`pess-${key}`}
            className={selectClass}
            value={input[key]}
            onChange={(e) =>
              setAnswer(key, e.target.value as PediatricEpworthAnswer)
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

      <PediatricEpworthResults
        result={result}
        answeredCount={answeredCount}
      />
    </div>
  );
}
