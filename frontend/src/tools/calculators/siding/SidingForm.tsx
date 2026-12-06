'use client';

import type {
  SidingFieldErrors,
  SidingInput,
  SidingResult,
  SidingSurface,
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
  input: SidingInput;
  errors: SidingFieldErrors;
  result: SidingResult | null;
  onChange: (input: SidingInput) => void;
}

export function SidingForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SidingInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate siding area for a wall or gable with openings and waste.
        Educational only.
      </p>

      <fieldset>
        <legend className={labelClass}>I&apos;m putting siding on a…</legend>
        <div className="space-y-2">
          {(
            [
              ['wall', 'Wall'],
              ['gable', 'Gable'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="sd-surface"
                checked={input.surface === value}
                onChange={() => set({ surface: value as SidingSurface })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {(
        [
          ['heightM', 'Height', 'm'],
          ['widthM', 'Width', 'm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`sd-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`sd-${key}`}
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

      <p className="text-[13px] font-medium text-accent">Doors</p>
      {(
        [
          ['doorCount', 'Count', ''],
          ['doorHeightCm', 'Height', 'cm'],
          ['doorWidthCm', 'Width', 'cm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`sd-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`sd-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              aria-invalid={Boolean(errors[key])}
              autoComplete="off"
            />
            {unit ? <span className={unitClass}>{unit}</span> : null}
          </div>
          {errors[key] ? (
            <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
          ) : null}
        </div>
      ))}
      <p className="text-xs text-muted-foreground">
        Total door area:{' '}
        {result ? `${result.doorAreaM2} m²` : '0 m²'}
      </p>

      <p className="text-[13px] font-medium text-accent">Windows</p>
      {(
        [
          ['windowCount', 'Count', ''],
          ['windowHeightCm', 'Height', 'cm'],
          ['windowWidthCm', 'Width', 'cm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`sd-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`sd-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              aria-invalid={Boolean(errors[key])}
              autoComplete="off"
            />
            {unit ? <span className={unitClass}>{unit}</span> : null}
          </div>
          {errors[key] ? (
            <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
          ) : null}
        </div>
      ))}
      <p className="text-xs text-muted-foreground">
        Total window area:{' '}
        {result ? `${result.windowAreaM2} m²` : '0 m²'}
      </p>

      <div>
        <label className={labelClass} htmlFor="sd-waste">
          Waste factor
        </label>
        <div className={shellClass}>
          <input
            id="sd-waste"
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
        <label className={labelClass} htmlFor="sd-price">
          Unit price
        </label>
        <div className={shellClass}>
          <input
            id="sd-price"
            className={inputClass}
            inputMode="decimal"
            value={input.unitPricePerM2}
            onChange={(e) => set({ unitPricePerM2: e.target.value })}
            aria-invalid={Boolean(errors.unitPricePerM2)}
            autoComplete="off"
          />
          <span className={unitClass}>PKR/m²</span>
        </div>
        {errors.unitPricePerM2 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.unitPricePerM2}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Siding needed</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.sidingNeededM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total price</span>
          <span className="tabular-nums text-accent">
            {result?.totalPrice != null ? `${result.totalPrice} PKR` : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}
