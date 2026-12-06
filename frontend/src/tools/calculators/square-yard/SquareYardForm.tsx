'use client';

import type {
  SquareYardFieldErrors,
  SquareYardInput,
  SquareYardResult,
  SquareYardShape,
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
  input: SquareYardInput;
  errors: SquareYardFieldErrors;
  result: SquareYardResult | null;
  onChange: (input: SquareYardInput) => void;
}

export function SquareYardForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SquareYardInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Advanced square-yard area, perimeter, and PKR cost estimate.
        Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="sy-shape">
          Shape
        </label>
        <div className={shellClass}>
          <select
            id="sy-shape"
            className={`${inputClass} appearance-none`}
            value={input.shape}
            onChange={(e) =>
              set({ shape: e.target.value as SquareYardShape })
            }
          >
            <option value="square">Square</option>
            <option value="rectangle">Rectangle</option>
            <option value="circle">Circle</option>
            <option value="triangle">Triangle</option>
          </select>
        </div>
      </div>

      {input.shape === 'square' || input.shape === 'rectangle' ? (
        <div>
          <label className={labelClass} htmlFor="sy-a">
            {input.shape === 'square' ? 'Side length a' : 'Length a'}
          </label>
          <div className={shellClass}>
            <input
              id="sy-a"
              className={inputClass}
              inputMode="decimal"
              value={input.sideAFt}
              onChange={(e) => set({ sideAFt: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>ft</span>
          </div>
        </div>
      ) : null}
      {input.shape === 'rectangle' ? (
        <div>
          <label className={labelClass} htmlFor="sy-b">
            Width b
          </label>
          <div className={shellClass}>
            <input
              id="sy-b"
              className={inputClass}
              inputMode="decimal"
              value={input.sideBFt}
              onChange={(e) => set({ sideBFt: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>ft</span>
          </div>
        </div>
      ) : null}
      {input.shape === 'circle' ? (
        <div>
          <label className={labelClass} htmlFor="sy-r">
            Radius
          </label>
          <div className={shellClass}>
            <input
              id="sy-r"
              className={inputClass}
              inputMode="decimal"
              value={input.radiusFt}
              onChange={(e) => set({ radiusFt: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>ft</span>
          </div>
        </div>
      ) : null}
      {input.shape === 'triangle' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="sy-base">
              Base
            </label>
            <div className={shellClass}>
              <input
                id="sy-base"
                className={inputClass}
                inputMode="decimal"
                value={input.baseFt}
                onChange={(e) => set({ baseFt: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>ft</span>
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="sy-h">
              Height
            </label>
            <div className={shellClass}>
              <input
                id="sy-h"
                className={inputClass}
                inputMode="decimal"
                value={input.heightFt}
                onChange={(e) => set({ heightFt: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>ft</span>
            </div>
          </div>
        </>
      ) : null}

      <p className="text-[13px] font-medium text-accent">Price estimation</p>
      {(
        [
          ['areaMaterialPerYd2', 'Unit area material price', 'PKR/yd²'],
          ['areaLaborPerYd2', 'Unit area labor cost', 'PKR/yd²'],
          ['borderMaterialPerYd', 'Unit border material price', 'PKR/yd'],
          ['borderLaborPerYd', 'Unit border labor cost', 'PKR/yd'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`sy-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`sy-${key}`}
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

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Area</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.areaYd2} yd²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Perimeter</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.perimeterYd} yd` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total cost</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.totalCost} PKR` : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}
