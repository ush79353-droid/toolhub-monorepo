'use client';

import type {
  NosingShape,
  StairCarpetFieldErrors,
  StairCarpetInput,
  StairCarpetResult,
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
  input: StairCarpetInput;
  errors: StairCarpetFieldErrors;
  result: StairCarpetResult | null;
  onChange: (input: StairCarpetInput) => void;
}

export function StairCarpetForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<StairCarpetInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate stair carpet length, width, and area. Educational only.
      </p>

      <p className="text-[13px] font-medium text-accent">Stair details</p>
      {(
        [
          ['steps', 'Number of steps', ''],
          ['riserCm', 'Riser rise', 'cm'],
          ['treadCm', 'Effective tread run', 'cm'],
          ['landingCm', 'Landing depth', 'cm'],
          ['widthCm', 'Stair width', 'cm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`sc-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`sc-${key}`}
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

      <fieldset>
        <legend className={labelClass}>With stair nosing overhang?</legend>
        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="sc-nosing"
              checked={!input.withNosing}
              onChange={() => set({ withNosing: false })}
            />
            No
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="sc-nosing"
              checked={input.withNosing}
              onChange={() => set({ withNosing: true })}
            />
            Yes
          </label>
        </div>
      </fieldset>

      {input.withNosing ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <div>
            <label className={labelClass} htmlFor="sc-shape">
              Nosing shape
            </label>
            <div className={shellClass}>
              <select
                id="sc-shape"
                className={`${inputClass} appearance-none`}
                value={input.nosingShape}
                onChange={(e) =>
                  set({ nosingShape: e.target.value as NosingShape })
                }
              >
                <option value="rounded">Rounded (bullnose)</option>
                <option value="rectangular">Rectangular</option>
                <option value="triangular">Triangular</option>
              </select>
            </div>
          </div>
          {(
            [
              ['nosingThicknessCm', 'Nosing thickness', 'cm'],
              ['nosingOverhangCm', 'Nosing overhang', 'cm'],
            ] as const
          ).map(([key, label, unit]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`sc-${key}`}>
                {label}
              </label>
              <div className={shellClass}>
                <input
                  id={`sc-${key}`}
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
        </div>
      ) : null}

      {(
        [
          ['extraLengthCm', 'Extra length', 'cm'],
          ['extraWidthCm', 'Extra width', 'cm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`sc-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`sc-${key}`}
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

      <div className="rounded-xl border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-accent"
          onClick={() => set({ showCosts: !input.showCosts })}
          aria-expanded={input.showCosts}
        >
          Cost details and results
          <span className="text-muted-foreground">
            {input.showCosts ? '−' : '+'}
          </span>
        </button>
        {input.showCosts ? (
          <div className="border-t border-border px-3 py-3">
            <label className={labelClass} htmlFor="sc-price">
              Carpet price
            </label>
            <div className={shellClass}>
              <input
                id="sc-price"
                className={inputClass}
                inputMode="decimal"
                value={input.pricePerM2}
                onChange={(e) => set({ pricePerM2: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>PKR/m²</span>
            </div>
          </div>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Carpet length</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.carpetLengthCm} cm` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Carpet width</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.carpetWidthCm} cm` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Carpet area</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.carpetAreaM2} m²` : '—'}
          </span>
        </div>
        {input.showCosts ? (
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">Total cost</span>
            <span className="tabular-nums font-semibold text-accent">
              {result?.totalCost != null ? `${result.totalCost} PKR` : '—'}
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
