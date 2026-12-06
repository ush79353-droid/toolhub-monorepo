'use client';

import type {
  CholesterolUnitsFieldErrors,
  CholesterolUnitsInput,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';

interface Props {
  input: CholesterolUnitsInput;
  errors: CholesterolUnitsFieldErrors;
  onChange: (input: CholesterolUnitsInput) => void;
}

export function CholesterolUnitsForm({ input, errors, onChange }: Props) {
  return (
    <div className="space-y-5">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Convert total/HDL/LDL cholesterol and triglycerides between mg/dL and
        mmol/L (NCBI factors 38.67 and 88.57). Educational lab-unit helper —
        not a diagnosis.
      </p>

      <div className="rounded-xl border border-border p-4 space-y-3">
        <p className="text-[13px] font-semibold text-accent">
          Total serum cholesterol, HDL or LDL
        </p>
        <div>
          <label className={labelClass} htmlFor="chol-mg">
            Cholesterol
          </label>
          <div className={shellClass}>
            <input
              id="chol-mg"
              className={inputClass}
              inputMode="decimal"
              value={input.cholMgDl}
              onChange={(e) =>
                onChange({
                  ...input,
                  cholMgDl: e.target.value,
                  lastEdited: 'cholMgDl',
                })
              }
              autoComplete="off"
            />
            <span className="pr-3 text-xs text-muted-foreground">mg/dL</span>
          </div>
          {errors.cholMgDl ? (
            <p className="mt-1 text-xs text-rose-600">{errors.cholMgDl}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="chol-mmol">
            Cholesterol
          </label>
          <div className={shellClass}>
            <input
              id="chol-mmol"
              className={inputClass}
              inputMode="decimal"
              value={input.cholMmolL}
              onChange={(e) =>
                onChange({
                  ...input,
                  cholMmolL: e.target.value,
                  lastEdited: 'cholMmolL',
                })
              }
              autoComplete="off"
            />
            <span className="pr-3 text-xs text-muted-foreground">mmol/L</span>
          </div>
          {errors.cholMmolL ? (
            <p className="mt-1 text-xs text-rose-600">{errors.cholMmolL}</p>
          ) : null}
        </div>
      </div>

      <div className="rounded-xl border border-border p-4 space-y-3">
        <p className="text-[13px] font-semibold text-accent">Triglycerides</p>
        <div>
          <label className={labelClass} htmlFor="trig-mg">
            Triglycerides
          </label>
          <div className={shellClass}>
            <input
              id="trig-mg"
              className={inputClass}
              inputMode="decimal"
              value={input.trigMgDl}
              onChange={(e) =>
                onChange({
                  ...input,
                  trigMgDl: e.target.value,
                  lastEdited: 'trigMgDl',
                })
              }
              autoComplete="off"
            />
            <span className="pr-3 text-xs text-muted-foreground">mg/dL</span>
          </div>
          {errors.trigMgDl ? (
            <p className="mt-1 text-xs text-rose-600">{errors.trigMgDl}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="trig-mmol">
            Triglycerides
          </label>
          <div className={shellClass}>
            <input
              id="trig-mmol"
              className={inputClass}
              inputMode="decimal"
              value={input.trigMmolL}
              onChange={(e) =>
                onChange({
                  ...input,
                  trigMmolL: e.target.value,
                  lastEdited: 'trigMmolL',
                })
              }
              autoComplete="off"
            />
            <span className="pr-3 text-xs text-muted-foreground">mmol/L</span>
          </div>
          {errors.trigMmolL ? (
            <p className="mt-1 text-xs text-rose-600">{errors.trigMmolL}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
