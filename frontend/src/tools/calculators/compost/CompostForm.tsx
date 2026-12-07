'use client';

import * as React from 'react';
import { SURFACE_PRESETS } from './calculation';
import type {
  CompostFieldErrors,
  CompostInput,
  CompostResult,
  CompostSurfaceType,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: CompostInput;
  errors: CompostFieldErrors;
  result: CompostResult | null;
  onChange: (input: CompostInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CompostForm({ input, errors, result, onChange }: Props) {
  const [weightOpen, setWeightOpen] = React.useState(false);
  const set = (patch: Partial<CompostInput>) => onChange({ ...input, ...patch });

  const onSurface = (surfaceType: CompostSurfaceType) => {
    const preset = SURFACE_PRESETS.find((p) => p.id === surfaceType);
    if (preset?.depthCm != null) {
      set({
        surfaceType,
        depthCm: String(Number(preset.depthCm.toFixed(4))),
      });
    } else {
      set({ surfaceType });
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Compost volume</p>
        <div>
          <label className={labelClass} htmlFor="cmp-l">
            Length
          </label>
          <div className={shellClass}>
            <input
              id="cmp-l"
              className={inputClass}
              inputMode="decimal"
              value={input.lengthM}
              onChange={(e) => set({ lengthM: e.target.value })}
              aria-invalid={Boolean(errors.lengthM)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              m
            </span>
          </div>
          <FieldError message={errors.lengthM} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cmp-w">
            Width
          </label>
          <div className={shellClass}>
            <input
              id="cmp-w"
              className={inputClass}
              inputMode="decimal"
              value={input.widthM}
              onChange={(e) => set({ widthM: e.target.value })}
              aria-invalid={Boolean(errors.widthM)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              m
            </span>
          </div>
          <FieldError message={errors.widthM} />
        </div>
        <div>
          <p className={labelClass}>Area</p>
          <div className={readClass}>
            {result ? `${result.areaM2.toFixed(4)} m²` : '—'}
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="cmp-type">
            Garden or lawn type
          </label>
          <select
            id="cmp-type"
            className={selectClass}
            value={input.surfaceType}
            onChange={(e) => onSurface(e.target.value as CompostSurfaceType)}
          >
            {SURFACE_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="cmp-d">
            Depth
          </label>
          <div className={shellClass}>
            <input
              id="cmp-d"
              className={inputClass}
              inputMode="decimal"
              value={input.depthCm}
              onChange={(e) =>
                set({ surfaceType: 'custom', depthCm: e.target.value })
              }
              aria-invalid={Boolean(errors.depthCm)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
          <FieldError message={errors.depthCm} />
        </div>
        <div>
          <p className={labelClass}>Volume</p>
          <div className={readClass}>
            {result ? `${result.volumeM3.toFixed(4)} m³` : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Compost cost</p>
        <div>
          <label className={labelClass} htmlFor="cmp-p">
            Price
          </label>
          <div className={shellClass}>
            <input
              id="cmp-p"
              className={inputClass}
              inputMode="decimal"
              value={input.pricePerM3}
              onChange={(e) => set({ pricePerM3: e.target.value })}
              aria-invalid={Boolean(errors.pricePerM3)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              PKR/m³
            </span>
          </div>
          <FieldError message={errors.pricePerM3} />
        </div>
        <div>
          <p className={labelClass}>Total cost</p>
          <div className={readClass}>
            {result?.totalCostPkr != null
              ? `${result.totalCostPkr.toLocaleString('en-PK', {
                  maximumFractionDigits: 2,
                })} PKR`
              : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          onClick={() => setWeightOpen((o) => !o)}
          aria-expanded={weightOpen}
        >
          Compost weight
          <span className="text-xs font-normal text-muted-foreground">
            {weightOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {weightOpen ? (
          <div className="space-y-3 pt-1">
            <div>
              <p className={labelClass}>Approx. weight</p>
              <div className={readClass}>
                {result
                  ? `${result.weightKg.toFixed(2)} kg (${result.weightLb.toFixed(1)} lb)`
                  : '—'}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Using ≈ 40 lb per cubic foot (Omni teaching default).
              </p>
            </div>
            <div>
              <p className={labelClass}>≈ 1 cu ft bags</p>
              <div className={readClass}>
                {result ? result.bags1CuFt.toFixed(2) : '—'}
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
