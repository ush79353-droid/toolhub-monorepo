'use client';

import { ALZHEIMERS_STAGES } from './calculation';
import { AlzheimersResults } from './AlzheimersResults';
import type {
  AlzheimersFieldErrors,
  AlzheimersInput,
  AlzheimersResult,
  AlzheimersStage,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: AlzheimersInput;
  errors: AlzheimersFieldErrors;
  result: AlzheimersResult | null;
  onChange: (input: AlzheimersInput) => void;
}

export function AlzheimersForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational Global Deterioration Scale (GDS) stage lookup. Population
        ranges only — not an individualized prognosis.
      </p>

      <div>
        <label className={labelClass} htmlFor="alz-stage">
          His/her stage of Alzheimer&apos;s
        </label>
        <select
          id="alz-stage"
          className={selectClass}
          value={input.stage}
          onChange={(e) =>
            onChange({ stage: e.target.value as AlzheimersStage })
          }
        >
          {ALZHEIMERS_STAGES.map((row) => (
            <option key={row.stage} value={row.stage}>
              {row.label}
            </option>
          ))}
        </select>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <AlzheimersResults result={result} />
    </div>
  );
}
