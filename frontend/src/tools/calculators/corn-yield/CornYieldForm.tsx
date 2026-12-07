'use client';

import * as React from 'react';
import type {
  CornKernelSize,
  CornYieldFieldErrors,
  CornYieldInput,
  CornYieldResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: CornYieldInput;
  errors: CornYieldFieldErrors;
  result: CornYieldResult | null;
  onChange: (input: CornYieldInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CornYieldForm({ input, errors, result, onChange }: Props) {
  const [profitOpen, setProfitOpen] = React.useState(false);
  const set = (patch: Partial<CornYieldInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        You need results from a 1/1000-acre sample. Expand Profit for revenue
        from price × total bushels.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="cy-kpe">
            Kernels per ear
          </label>
          <div className={shellClass}>
            <input
              id="cy-kpe"
              className={inputClass}
              inputMode="decimal"
              value={input.kernelsPerEar}
              onChange={(e) => set({ kernelsPerEar: e.target.value })}
              aria-invalid={Boolean(errors.kernelsPerEar)}
              autoComplete="off"
            />
          </div>
          <FieldError message={errors.kernelsPerEar} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cy-ears">
            Ears in a sample
          </label>
          <div className={shellClass}>
            <input
              id="cy-ears"
              className={inputClass}
              inputMode="decimal"
              value={input.earsInSample}
              onChange={(e) => set({ earsInSample: e.target.value })}
              aria-invalid={Boolean(errors.earsInSample)}
              autoComplete="off"
            />
          </div>
          <FieldError message={errors.earsInSample} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cy-field">
            Size of the field
          </label>
          <div className={shellClass}>
            <input
              id="cy-field"
              className={inputClass}
              inputMode="decimal"
              value={input.fieldAcres}
              onChange={(e) => set({ fieldAcres: e.target.value })}
              aria-invalid={Boolean(errors.fieldAcres)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              ac
            </span>
          </div>
          <FieldError message={errors.fieldAcres} />
        </div>
        <fieldset>
          <legend className={labelClass}>Size of the kernels</legend>
          <div className="flex flex-wrap gap-3">
            {(['small', 'medium', 'large'] as const).map((size) => (
              <label
                key={size}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="kernel-size"
                  checked={input.kernelSize === size}
                  onChange={() => set({ kernelSize: size as CornKernelSize })}
                />
                {size[0].toUpperCase() + size.slice(1)}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Results</p>
        <div>
          <p className={labelClass}>Yield per acre</p>
          <div className={readClass}>
            {result ? `${result.yieldPerAcreBu.toFixed(2)} bushels` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Total yield</p>
          <div className={readClass}>
            {result ? `${result.totalYieldBu.toFixed(2)} bushels` : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          onClick={() => setProfitOpen((o) => !o)}
          aria-expanded={profitOpen}
        >
          Profit
          <span className="text-xs font-normal text-muted-foreground">
            {profitOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {profitOpen ? (
          <div className="space-y-3 pt-1">
            <div>
              <label className={labelClass} htmlFor="cy-price">
                Price per bushel
              </label>
              <div className={shellClass}>
                <input
                  id="cy-price"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.pricePerBushel}
                  onChange={(e) => set({ pricePerBushel: e.target.value })}
                  aria-invalid={Boolean(errors.pricePerBushel)}
                  autoComplete="off"
                />
              </div>
              <FieldError message={errors.pricePerBushel} />
            </div>
            <div>
              <p className={labelClass}>Profit</p>
              <div className={readClass}>
                {result?.profit != null
                  ? result.profit.toLocaleString(undefined, {
                      maximumFractionDigits: 2,
                    })
                  : '—'}
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
