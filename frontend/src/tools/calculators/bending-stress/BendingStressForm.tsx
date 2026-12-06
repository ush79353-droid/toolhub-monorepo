'use client';

import type {
  BendingStressFieldErrors,
  BendingStressInput,
  BendingStressResult,
  SectionShape,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: BendingStressInput;
  errors: BendingStressFieldErrors;
  result: BendingStressResult | null;
  onChange: (input: BendingStressInput) => void;
}

export function BendingStressForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<BendingStressInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Maximum bending stress σ = M c / I for common solid sections. Side
        inputs are in mm; moment in N·m; stress in MPa.
      </p>

      <div>
        <label className={labelClass} htmlFor="bs-shape">
          Cross-section of the beam
        </label>
        <select
          id="bs-shape"
          className={selectClass}
          value={input.shape}
          onChange={(e) => set({ shape: e.target.value as SectionShape })}
        >
          <option value="square">Square</option>
          <option value="rectangle">Rectangle</option>
          <option value="circle">Circle</option>
        </select>
      </div>

      {input.shape === 'square' ? (
        <div>
          <label className={labelClass} htmlFor="bs-side">
            Side (a) mm
          </label>
          <div className={shellClass}>
            <input
              id="bs-side"
              className={inputClass}
              inputMode="decimal"
              value={input.side}
              onChange={(e) => set({ side: e.target.value })}
              aria-invalid={Boolean(errors.side)}
              autoComplete="off"
            />
          </div>
          {errors.side ? (
            <p className="mt-1 text-xs text-rose-600">{errors.side}</p>
          ) : null}
        </div>
      ) : null}

      {input.shape === 'rectangle' ? (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="bs-w">
              Width (b) mm
            </label>
            <div className={shellClass}>
              <input
                id="bs-w"
                className={inputClass}
                inputMode="decimal"
                value={input.width}
                onChange={(e) => set({ width: e.target.value })}
                aria-invalid={Boolean(errors.width)}
                autoComplete="off"
              />
            </div>
            {errors.width ? (
              <p className="mt-1 text-xs text-rose-600">{errors.width}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bs-h">
              Height (h) mm
            </label>
            <div className={shellClass}>
              <input
                id="bs-h"
                className={inputClass}
                inputMode="decimal"
                value={input.height}
                onChange={(e) => set({ height: e.target.value })}
                aria-invalid={Boolean(errors.height)}
                autoComplete="off"
              />
            </div>
            {errors.height ? (
              <p className="mt-1 text-xs text-rose-600">{errors.height}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      {input.shape === 'circle' ? (
        <div>
          <label className={labelClass} htmlFor="bs-d">
            Diameter (d) mm
          </label>
          <div className={shellClass}>
            <input
              id="bs-d"
              className={inputClass}
              inputMode="decimal"
              value={input.diameter}
              onChange={(e) => set({ diameter: e.target.value })}
              aria-invalid={Boolean(errors.diameter)}
              autoComplete="off"
            />
          </div>
          {errors.diameter ? (
            <p className="mt-1 text-xs text-rose-600">{errors.diameter}</p>
          ) : null}
        </div>
      ) : null}

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.showParams}
          onChange={(e) => set({ showParams: e.target.checked })}
        />
        Show parameters Ix, c, and Sx
      </label>

      {input.showParams && result ? (
        <div className="rounded-lg border border-border px-3 py-2 text-sm">
          <div className={resultRowClass}>
            <span className="text-muted-foreground">Ix</span>
            <span className="tabular-nums">{result.ixM4.toExponential(4)} m⁴</span>
          </div>
          <div className={resultRowClass}>
            <span className="text-muted-foreground">c</span>
            <span className="tabular-nums">{result.cM} m</span>
          </div>
          <div className={resultRowClass}>
            <span className="text-muted-foreground">Sx</span>
            <span className="tabular-nums">{result.sxM3.toExponential(4)} m³</span>
          </div>
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="bs-m">
          Applied bending moment M (N·m)
        </label>
        <div className={shellClass}>
          <input
            id="bs-m"
            className={inputClass}
            inputMode="decimal"
            value={input.moment}
            onChange={(e) => set({ moment: e.target.value })}
            aria-invalid={Boolean(errors.moment)}
            autoComplete="off"
          />
        </div>
        {errors.moment ? (
          <p className="mt-1 text-xs text-rose-600">{errors.moment}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Maximum bending stress σ_max
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.sigmaMaxMPa} MPa` : '—'}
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
