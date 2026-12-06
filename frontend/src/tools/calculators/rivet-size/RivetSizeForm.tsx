'use client';

import * as React from 'react';
import type {
  RivetApplication,
  RivetHead,
  RivetSizeFieldErrors,
  RivetSizeInput,
  RivetSizeResult,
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
  input: RivetSizeInput;
  errors: RivetSizeFieldErrors;
  result: RivetSizeResult | null;
  onChange: (input: RivetSizeInput) => void;
}

export function RivetSizeForm({ input, errors, result, onChange }: Props) {
  const [holeOpen, setHoleOpen] = React.useState(false);
  const set = (patch: Partial<RivetSizeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Size rivet shank diameter and length from plate thickness. Educational
        estimate only.
      </p>

      <fieldset>
        <legend className={labelClass}>Head shape</legend>
        <div className="space-y-2">
          {(
            [
              ['button', 'Button'],
              ['countersunk', 'Countersunk'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="rv-head"
                checked={input.head === value}
                onChange={() => set({ head: value as RivetHead })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {input.head === 'button' ? (
        <fieldset>
          <legend className={labelClass}>Application</legend>
          <div className="space-y-2">
            {(
              [
                ['general', 'General construction'],
                ['boiler', 'Boiler construction'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="rv-app"
                  checked={input.application === value}
                  onChange={() =>
                    set({ application: value as RivetApplication })
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="rv-thickest">
          Thickest plate thickness
        </label>
        <div className={shellClass}>
          <input
            id="rv-thickest"
            className={inputClass}
            inputMode="decimal"
            value={input.thickestMm}
            onChange={(e) => set({ thickestMm: e.target.value })}
            aria-invalid={Boolean(errors.thickestMm)}
            autoComplete="off"
          />
          <span className={unitClass}>mm</span>
        </div>
        {errors.thickestMm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.thickestMm}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="rv-other">
          Other plates&apos; total thickness
        </label>
        <div className={shellClass}>
          <input
            id="rv-other"
            className={inputClass}
            inputMode="decimal"
            value={input.otherPlatesMm}
            onChange={(e) => set({ otherPlatesMm: e.target.value })}
            aria-invalid={Boolean(errors.otherPlatesMm)}
            autoComplete="off"
          />
          <span className={unitClass}>mm</span>
        </div>
        {errors.otherPlatesMm ? (
          <p className="mt-1 text-xs text-rose-600">{errors.otherPlatesMm}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="rv-clamp">
          Total clamping thickness
        </label>
        <div className={shellClass}>
          <input
            id="rv-clamp"
            className={inputClass}
            inputMode="decimal"
            value={input.clampingMm}
            onChange={(e) => set({ clampingMm: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>mm</span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Minimum shank diameter
          </span>
          <span className="tabular-nums text-accent">
            {result ? `${result.minDiameterMm} mm` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Recommended shank diameter
          </span>
          <span className="tabular-nums font-semibold text-accent">
            {result
              ? `${result.selected.label} (${result.selected.diameterMm} mm)`
              : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Allowance for closing head
          </span>
          <span className="tabular-nums text-accent">
            {result ? `${result.allowanceMm} mm` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Rivet shank length
          </span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.shankLengthMm} mm` : '—'}
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-accent"
          onClick={() => setHoleOpen((v) => !v)}
          aria-expanded={holeOpen}
        >
          Hole diameter
          <span className="text-muted-foreground">{holeOpen ? '−' : '+'}</span>
        </button>
        {holeOpen ? (
          <div className="border-t border-border px-3 py-2">
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Minimum hole diameter
              </span>
              <span className="tabular-nums text-accent">
                {result ? `${result.selected.holeMinMm} mm` : '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">
                Maximum hole diameter
              </span>
              <span className="tabular-nums text-accent">
                {result ? `${result.selected.holeMaxMm} mm` : '—'}
              </span>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
