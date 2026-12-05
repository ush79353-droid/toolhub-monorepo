'use client';

import { DASI_ITEMS, DASI_LABELS, DASI_WEIGHTS } from './calculation';
import type {
  DasiFieldErrors,
  DasiInput,
  DasiItem,
  DasiResult,
  YesNo,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: DasiInput;
  errors: DasiFieldErrors;
  result: DasiResult | null;
  answeredCount: number;
  onChange: (input: DasiInput) => void;
}

export function DasiForm({
  input,
  errors,
  result,
  answeredCount,
  onChange,
}: Props) {
  const setItem = (key: DasiItem, value: YesNo) => {
    onChange({ ...input, [key]: value });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Answer Yes or No for each activity you can do. Unanswered is not the
        same as No. DASI max 58.2; VO₂peak and METs are derived.
      </p>

      {DASI_ITEMS.map((key) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`dasi-${key}`}>
            {DASI_LABELS[key]}
            <span className="ml-1 text-xs font-normal text-muted-foreground">
              (+{DASI_WEIGHTS[key]} if Yes)
            </span>
          </label>
          <select
            id={`dasi-${key}`}
            className={selectClass}
            value={input[key]}
            onChange={(e) => setItem(key, e.target.value as YesNo)}
          >
            <option value="">Select</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
      ))}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="space-y-2 rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-accent">
          <p className="text-center text-xs font-medium uppercase tracking-wide opacity-80">
            Results
          </p>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div>
              <p className="text-xs text-muted-foreground">DASI</p>
              <p className="text-lg font-semibold tabular-nums">
                {result.formattedDasi}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">VO₂peak</p>
              <p className="text-lg font-semibold tabular-nums">
                {result.formattedVo2}
              </p>
              <p className="text-[10px] text-muted-foreground">mL/kg/min</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">METs</p>
              <p className="text-lg font-semibold tabular-nums">
                {result.formattedMets}
              </p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          {answeredCount === 0
            ? 'Answer all 12 activities to see DASI, VO₂peak, and METs.'
            : `Answered ${answeredCount} of 12 — finish every item for results.`}
        </p>
      )}
    </div>
  );
}
