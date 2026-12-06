'use client';

import type {
  PlywoodFieldErrors,
  PlywoodInput,
  PlywoodResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: PlywoodInput;
  errors: PlywoodFieldErrors;
  result: PlywoodResult | null;
  onChange: (input: PlywoodInput) => void;
}

export function PlywoodForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PlywoodInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate plywood sheets with waste and PKR/m² cost. Educational only.
      </p>

      <p className="text-[13px] font-medium text-accent">Surface to cover</p>
      {(
        [
          ['lengthM', 'Length', 'm'],
          ['widthM', 'Width', 'm'],
          ['areaM2', 'Total area to cover', 'm²'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`ply-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`ply-${key}`}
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

      <p className="text-[13px] font-medium text-accent">
        Single plywood sheet
      </p>
      {(
        [
          ['sheetLengthCm', 'Length', 'cm'],
          ['sheetWidthCm', 'Width', 'cm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`ply-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`ply-${key}`}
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
        <label className={labelClass} htmlFor="ply-waste">
          Waste factor
        </label>
        <div className={shellClass}>
          <input
            id="ply-waste"
            className={inputClass}
            inputMode="decimal"
            value={input.wastePercent}
            onChange={(e) => set({ wastePercent: e.target.value })}
            aria-invalid={Boolean(errors.wastePercent)}
            autoComplete="off"
          />
          <span className={unitClass}>%</span>
        </div>
        {errors.wastePercent ? (
          <p className="mt-1 text-xs text-rose-600">{errors.wastePercent}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ply-price">
          Plywood price
        </label>
        <div className={shellClass}>
          <input
            id="ply-price"
            className={inputClass}
            inputMode="decimal"
            value={input.pricePerM2}
            onChange={(e) => set({ pricePerM2: e.target.value })}
            aria-invalid={Boolean(errors.pricePerM2)}
            autoComplete="off"
          />
          <span className={unitClass}>PKR/m²</span>
        </div>
        {errors.pricePerM2 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.pricePerM2}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Sheet area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.sheetAreaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Number of plywood sheets
          </span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? result.sheets : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Cost (whole sheets)
          </span>
          <span className="tabular-nums text-accent">
            {result?.costWholeSheets !== null &&
            result?.costWholeSheets !== undefined
              ? `${result.costWholeSheets} PKR`
              : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Cost (area-based)
          </span>
          <span className="tabular-nums text-accent">
            {result?.costAreaBased !== null &&
            result?.costAreaBased !== undefined
              ? `${result.costAreaBased} PKR`
              : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}
