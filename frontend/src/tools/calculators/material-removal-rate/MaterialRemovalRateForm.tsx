'use client';

import type {
  MaterialRemovalRateFieldErrors,
  MaterialRemovalRateInput,
  MaterialRemovalRateResult,
  MrrOperation,
  MrrOutputUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

const FIELDS_BY_OP: Record<
  MrrOperation,
  { key: keyof MaterialRemovalRateInput; label: string; unit: string }[]
> = {
  turning: [
    { key: 'dp', label: 'Depth of cut Dp', unit: 'mm' },
    { key: 'fr', label: 'Feed rate Fr', unit: 'mm/rev' },
    { key: 'vc', label: 'Cutting speed Vc', unit: 'mm/min' },
  ],
  milling: [
    { key: 'dp', label: 'Axial depth Dp', unit: 'mm' },
    { key: 'dr', label: 'Radial depth Dr', unit: 'mm' },
    { key: 'vf', label: 'Feed velocity Vf', unit: 'mm/min' },
  ],
  grooving: [
    { key: 'w', label: 'Groove width W', unit: 'mm' },
    { key: 'fr', label: 'Feed rate Fr', unit: 'mm/rev' },
    { key: 'vc', label: 'Cutting speed Vc', unit: 'mm/min' },
  ],
  drilling: [
    { key: 'd', label: 'Drill diameter D', unit: 'mm' },
    { key: 'fr', label: 'Feed rate Fr', unit: 'mm/rev' },
    { key: 'vc', label: 'Cutting speed Vc', unit: 'mm/min' },
  ],
  grinding: [
    { key: 'w', label: 'Width of cut W', unit: 'mm' },
    { key: 'dc', label: 'Depth of cut Dc', unit: 'mm' },
    { key: 'v', label: 'Work speed V', unit: 'mm/min' },
  ],
};

interface Props {
  input: MaterialRemovalRateInput;
  errors: MaterialRemovalRateFieldErrors;
  result: MaterialRemovalRateResult | null;
  onChange: (input: MaterialRemovalRateInput) => void;
}

export function MaterialRemovalRateForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<MaterialRemovalRateInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate volumetric material removal rate by machining process.
        Educational estimate only.
      </p>

      <div>
        <label className={labelClass} htmlFor="mrr-op">
          Operation
        </label>
        <select
          id="mrr-op"
          className={selectClass}
          value={input.operation}
          onChange={(e) =>
            set({ operation: e.target.value as MrrOperation })
          }
        >
          <option value="turning">Turning</option>
          <option value="drilling">Drilling</option>
          <option value="milling">Milling</option>
          <option value="grinding">Grinding</option>
          <option value="grooving">Grooving</option>
        </select>
      </div>

      {FIELDS_BY_OP[input.operation].map(({ key, label, unit }) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`mrr-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`mrr-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              aria-invalid={Boolean(errors[key])}
              autoComplete="off"
            />
            <span className={unitClass}>{unit}</span>
          </div>
          {errors[key] ? (
            <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
          ) : null}
        </div>
      ))}

      <div>
        <label className={labelClass} htmlFor="mrr-unit">
          MRR unit
        </label>
        <select
          id="mrr-unit"
          className={selectClass}
          value={input.outputUnit}
          onChange={(e) =>
            set({ outputUnit: e.target.value as MrrOutputUnit })
          }
        >
          <option value="mm3_s">mm³/s</option>
          <option value="mm3_min">mm³/min</option>
        </select>
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">MRR</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.mrrDisplay} ${result.unitLabel}` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
