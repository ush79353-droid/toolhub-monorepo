'use client';

import type {
  GlassShape,
  GlassTypeId,
  GlassWeightFieldErrors,
  GlassWeightInput,
  GlassWeightResult,
} from './types';
import { densityForGlassType } from './types';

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
  input: GlassWeightInput;
  errors: GlassWeightFieldErrors;
  result: GlassWeightResult | null;
  onChange: (input: GlassWeightInput) => void;
}

export function GlassWeightForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<GlassWeightInput>) =>
    onChange({ ...input, ...patch });
  const densityLocked = input.glassType !== 'custom';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate glass sheet weight from type, shape, size, thickness, and
        quantity. Educational only.
      </p>

      <p className="text-[13px] font-semibold text-accent">
        Glass type and shape
      </p>
      <div>
        <label className={labelClass} htmlFor="gw-type">
          Glass type
        </label>
        <div className={shellClass}>
          <select
            id="gw-type"
            className={`${inputClass} appearance-none`}
            value={input.glassType}
            onChange={(e) => {
              const glassType = e.target.value as GlassTypeId;
              set({
                glassType,
                densityGPerCm3: densityForGlassType(glassType),
              });
            }}
          >
            <option value="annealed">Annealed glass</option>
            <option value="tempered">Tempered glass</option>
            <option value="window">Window glass</option>
            <option value="laminated">Laminated glass</option>
            <option value="borosilicate">Borosilicate glass</option>
            <option value="custom">Custom density</option>
          </select>
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="gw-dens">
          Density
        </label>
        <div className={shellClass}>
          <input
            id="gw-dens"
            className={inputClass}
            inputMode="decimal"
            value={input.densityGPerCm3}
            onChange={(e) => set({ densityGPerCm3: e.target.value })}
            readOnly={densityLocked}
            autoComplete="off"
          />
          <span className={unitClass}>g/cm³</span>
        </div>
        {errors.densityGPerCm3 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.densityGPerCm3}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="gw-shape">
          Shape
        </label>
        <div className={shellClass}>
          <select
            id="gw-shape"
            className={`${inputClass} appearance-none`}
            value={input.shape}
            onChange={(e) => set({ shape: e.target.value as GlassShape })}
          >
            <option value="rectangular">Rectangular</option>
            <option value="circular">Circular</option>
          </select>
        </div>
      </div>

      {input.shape === 'rectangular' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="gw-h">
              Height
            </label>
            <div className={shellClass}>
              <input
                id="gw-h"
                className={inputClass}
                inputMode="decimal"
                value={input.heightCm}
                onChange={(e) => set({ heightCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.heightCm ? (
              <p className="mt-1 text-xs text-rose-600">{errors.heightCm}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="gw-w">
              Width
            </label>
            <div className={shellClass}>
              <input
                id="gw-w"
                className={inputClass}
                inputMode="decimal"
                value={input.widthCm}
                onChange={(e) => set({ widthCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.widthCm ? (
              <p className="mt-1 text-xs text-rose-600">{errors.widthCm}</p>
            ) : null}
          </div>
        </>
      ) : (
        <div>
          <label className={labelClass} htmlFor="gw-d">
            Diameter
          </label>
          <div className={shellClass}>
            <input
              id="gw-d"
              className={inputClass}
              inputMode="decimal"
              value={input.diameterCm}
              onChange={(e) => set({ diameterCm: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>cm</span>
          </div>
          {errors.diameterCm ? (
            <p className="mt-1 text-xs text-rose-600">{errors.diameterCm}</p>
          ) : null}
        </div>
      )}

      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Area</span>
        <span className="tabular-nums text-accent">
          {result ? `${result.areaCm2} cm²` : '—'}
        </span>
      </div>

      <div>
        <label className={labelClass} htmlFor="gw-t">
          Thickness
        </label>
        <div className={shellClass}>
          <input
            id="gw-t"
            className={inputClass}
            inputMode="decimal"
            value={input.thicknessMm}
            onChange={(e) => set({ thicknessMm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>mm</span>
        </div>
        {errors.thicknessMm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.thicknessMm}</p>
        ) : null}
      </div>
      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Volume</span>
        <span className="tabular-nums text-accent">
          {result ? `${result.volumeCm3} cm³` : '—'}
        </span>
      </div>
      <div>
        <label className={labelClass} htmlFor="gw-q">
          Quantity
        </label>
        <div className={shellClass}>
          <input
            id="gw-q"
            className={inputClass}
            inputMode="decimal"
            value={input.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
            autoComplete="off"
          />
        </div>
        {errors.quantity ? (
          <p className="mt-1 text-xs text-rose-600">{errors.quantity}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total weight</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.totalWeightKg} kg` : '—'}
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
