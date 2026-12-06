'use client';

import type {
  FireGlassFieldErrors,
  FireGlassInput,
  FireGlassResult,
  FireGlassType,
  FirePitShape,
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
  input: FireGlassInput;
  errors: FireGlassFieldErrors;
  result: FireGlassResult | null;
  onChange: (input: FireGlassInput) => void;
}

export function FireGlassForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<FireGlassInput>) =>
    onChange({ ...input, ...patch });

  const densityLocked = input.glassType !== 'custom';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate fire glass weight from glass type, fire pit shape, size, and
        fill depth. Educational only.
      </p>

      <p className="text-[13px] font-semibold text-accent">
        Fire glass and pit details
      </p>

      <div>
        <label className={labelClass} htmlFor="fg-type">
          Glass type
        </label>
        <div className={shellClass}>
          <select
            id="fg-type"
            className={`${inputClass} appearance-none`}
            value={input.glassType}
            onChange={(e) => {
              const glassType = e.target.value as FireGlassType;
              set({
                glassType,
                densityGPerCm3: densityForGlassType(glassType),
              });
            }}
          >
            <option value="reflective">Reflective fire glass</option>
            <option value="recycled">Recycled fire glass</option>
            <option value="custom">Custom density</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="fg-density">
          Glass density
        </label>
        <div className={shellClass}>
          <input
            id="fg-density"
            className={inputClass}
            inputMode="decimal"
            value={input.densityGPerCm3}
            onChange={(e) => set({ densityGPerCm3: e.target.value })}
            readOnly={densityLocked}
            aria-readonly={densityLocked}
            autoComplete="off"
          />
          <span className={unitClass}>g/cm³</span>
        </div>
        {errors.densityGPerCm3 ? (
          <p className="mt-1 text-xs text-rose-600">{errors.densityGPerCm3}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="fg-shape">
          Fire pit shape
        </label>
        <div className={shellClass}>
          <select
            id="fg-shape"
            className={`${inputClass} appearance-none`}
            value={input.shape}
            onChange={(e) => set({ shape: e.target.value as FirePitShape })}
          >
            <option value="rectangular">Rectangular</option>
            <option value="square">Square</option>
            <option value="circular">Circular</option>
          </select>
        </div>
      </div>

      <p className="text-[13px] font-semibold text-accent">
        Fire pit dimensions
      </p>

      {input.shape === 'rectangular' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="fg-length">
              Length
            </label>
            <div className={shellClass}>
              <input
                id="fg-length"
                className={inputClass}
                inputMode="decimal"
                value={input.lengthCm}
                onChange={(e) => set({ lengthCm: e.target.value })}
                autoComplete="off"
              />
              <span className={unitClass}>cm</span>
            </div>
            {errors.lengthCm ? (
              <p className="mt-1 text-xs text-rose-600">{errors.lengthCm}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="fg-width">
              Width
            </label>
            <div className={shellClass}>
              <input
                id="fg-width"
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
      ) : null}

      {input.shape === 'square' ? (
        <div>
          <label className={labelClass} htmlFor="fg-side">
            Side
          </label>
          <div className={shellClass}>
            <input
              id="fg-side"
              className={inputClass}
              inputMode="decimal"
              value={input.sideCm}
              onChange={(e) => set({ sideCm: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>cm</span>
          </div>
          {errors.sideCm ? (
            <p className="mt-1 text-xs text-rose-600">{errors.sideCm}</p>
          ) : null}
        </div>
      ) : null}

      {input.shape === 'circular' ? (
        <div>
          <label className={labelClass} htmlFor="fg-diameter">
            Diameter
          </label>
          <div className={shellClass}>
            <input
              id="fg-diameter"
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
      ) : null}

      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Area</span>
        <span className="tabular-nums text-accent">
          {result ? `${result.areaCm2} cm²` : '—'}
        </span>
      </div>

      <div>
        <label className={labelClass} htmlFor="fg-depth">
          Depth
        </label>
        <div className={shellClass}>
          <input
            id="fg-depth"
            className={inputClass}
            inputMode="decimal"
            value={input.depthCm}
            onChange={(e) => set({ depthCm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>cm</span>
        </div>
        {errors.depthCm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.depthCm}</p>
        ) : null}
      </div>

      <div className={resultRowClass}>
        <span className="text-sm text-muted-foreground">Volume</span>
        <span className="tabular-nums text-accent">
          {result ? `${result.volumeCm3} cm³` : '—'}
        </span>
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <p className="mb-1 text-[13px] font-semibold text-accent">
          How much fire glass do you need?
        </p>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total weight</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.weightKg} kg` : '—'}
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
