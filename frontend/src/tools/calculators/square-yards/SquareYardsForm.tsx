'use client';

import {
  LENGTH_UNITS,
  type LengthUnit,
  type SquareYardsFieldErrors,
  type SquareYardsInput,
  type SquareYardsResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitSelectClass =
  'h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: SquareYardsInput;
  errors: SquareYardsFieldErrors;
  result: SquareYardsResult | null;
  onChange: (input: SquareYardsInput) => void;
}

function DimField({
  id,
  label,
  value,
  unit,
  error,
  onValue,
  onUnit,
}: {
  id: string;
  label: string;
  value: string;
  unit: LengthUnit;
  error?: string;
  onValue: (v: string) => void;
  onUnit: (u: LengthUnit) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`sy-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`sy-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onValue(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <select
          className={unitSelectClass}
          value={unit}
          onChange={(e) => onUnit(e.target.value as LengthUnit)}
          aria-label={`${label} unit`}
        >
          {LENGTH_UNITS.map((u) => (
            <option key={u.value} value={u.value}>
              {u.label}
            </option>
          ))}
        </select>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function SquareYardsForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SquareYardsInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        This is the simple square yards calculator. For multi-shape area and
        perimeter costing, use the Square Yard Calculator.
      </p>

      <div className={sectionClass}>
        <DimField
          id="L"
          label="Length"
          value={input.length}
          unit={input.lengthUnit}
          error={errors.length}
          onValue={(length) => set({ length })}
          onUnit={(lengthUnit) => set({ lengthUnit })}
        />
        <DimField
          id="W"
          label="Width"
          value={input.width}
          unit={input.widthUnit}
          error={errors.width}
          onValue={(width) => set({ width })}
          onUnit={(widthUnit) => set({ widthUnit })}
        />
        <div>
          <label className={labelClass} htmlFor="sy-price">
            Cost of one square yd (optional)
          </label>
          <div className={shellClass}>
            <input
              id="sy-price"
              className={inputClass}
              inputMode="decimal"
              value={input.pricePerYd2}
              onChange={(e) => set({ pricePerYd2: e.target.value })}
              aria-invalid={Boolean(errors.pricePerYd2)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              PKR / yd²
            </span>
          </div>
          {errors.pricePerYd2 ? (
            <p className="mt-1 text-xs text-rose-600">{errors.pricePerYd2}</p>
          ) : null}
        </div>
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Yardage</p>
          <div className={readClass}>
            <span>{result ? result.yardageYd2.toFixed(4) : '—'}</span>
            <span className="text-xs text-muted-foreground">yd²</span>
          </div>
        </div>
        <div>
          <p className={labelClass}>Calculated price</p>
          <div className={readClass}>
            <span>
              {result ? result.estimatedPricePkr.toFixed(2) : '—'}
            </span>
            <span className="text-xs text-muted-foreground">PKR</span>
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
