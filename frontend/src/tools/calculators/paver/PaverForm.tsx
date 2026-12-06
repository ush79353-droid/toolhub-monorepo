'use client';

import type { PaverFieldErrors, PaverInput, PaverResult } from './types';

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

interface Props {
  input: PaverInput;
  errors: PaverFieldErrors;
  result: PaverResult | null;
  onChange: (input: PaverInput) => void;
}

export function PaverForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PaverInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate paver count from project area and pieces per m². Educational
        estimate only.
      </p>

      <div>
        <p className={labelClass}>Project area shape</p>
        <div className="flex flex-col gap-2 text-sm text-accent">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="paver-mode"
              checked={input.mode === 'single'}
              onChange={() => set({ mode: 'single' })}
            />
            Single rectangle
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="paver-mode"
              checked={input.mode === 'several'}
              onChange={() => set({ mode: 'several' })}
            />
            Several identical rectangles
          </label>
        </div>
      </div>

      {(
        [
          ['widthM', 'Width', 'm'],
          ['lengthM', 'Length', 'm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`pv-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`pv-${key}`}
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

      {input.mode === 'several' ? (
        <div>
          <label className={labelClass} htmlFor="pv-count">
            Number of rectangles
          </label>
          <div className={shellClass}>
            <input
              id="pv-count"
              className={inputClass}
              inputMode="numeric"
              value={input.rectangleCount}
              onChange={(e) => set({ rectangleCount: e.target.value })}
              aria-invalid={Boolean(errors.rectangleCount)}
              autoComplete="off"
            />
          </div>
          {errors.rectangleCount ? (
            <p className="mt-1 text-xs text-rose-600">{errors.rectangleCount}</p>
          ) : null}
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.showBrickSize}
          onChange={(e) => set({ showBrickSize: e.target.checked })}
        />
        Paver brick size
      </label>
      {input.showBrickSize ? (
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              ['paverWidthMm', 'Paver width'],
              ['paverLengthMm', 'Paver length'],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`pv-${key}`}>
                {label}
              </label>
              <div className={shellClass}>
                <input
                  id={`pv-${key}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                  autoComplete="off"
                />
                <span className={unitClass}>mm</span>
              </div>
            </div>
          ))}
          {errors.paverWidthMm ? (
            <p className="col-span-2 text-xs text-rose-600">
              {errors.paverWidthMm}
            </p>
          ) : null}
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="pv-ppm">
          Pavers per m²
        </label>
        <div className={shellClass}>
          <input
            id="pv-ppm"
            className={inputClass}
            inputMode="decimal"
            value={input.paversPerM2}
            onChange={(e) =>
              set({ paversPerM2: e.target.value, showBrickSize: false })
            }
            aria-invalid={Boolean(errors.paversPerM2)}
            autoComplete="off"
          />
        </div>
        {errors.paversPerM2 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.paversPerM2}</p>
        ) : null}
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.showCosts}
          onChange={(e) => set({ showCosts: e.target.checked })}
        />
        The costs
      </label>
      {input.showCosts ? (
        <>
          <div>
            <label className={labelClass} htmlFor="pv-price">
              Price per paver
            </label>
            <div className={shellClass}>
              <input
                id="pv-price"
                className={inputClass}
                inputMode="decimal"
                value={input.pricePerPaver}
                onChange={(e) => set({ pricePerPaver: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>PKR</span>
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="pv-install">
              Installation price
            </label>
            <div className={shellClass}>
              <input
                id="pv-install"
                className={inputClass}
                inputMode="decimal"
                value={input.installPricePerM2}
                onChange={(e) => set({ installPricePerM2: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>PKR/m²</span>
            </div>
          </div>
        </>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Project area</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.projectAreaM2} m²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Number of pavers</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.paverCount : '—'}
          </span>
        </div>
        {input.showCosts ? (
          <div className={resultRowClass}>
            <span className="text-sm text-muted-foreground">Total cost</span>
            <span className="tabular-nums text-accent">
              {result?.totalCost != null ? `${result.totalCost} PKR` : '—'}
            </span>
          </div>
        ) : null}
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
