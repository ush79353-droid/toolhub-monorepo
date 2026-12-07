'use client';

import type { WeldingResult } from './calculation';
import {
  WELD_TYPE_OPTIONS,
  type WeldType,
  type WeldingField,
  type WeldingFieldErrors,
  type WeldingInput,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: WeldingInput;
  errors: WeldingFieldErrors;
  result: WeldingResult | null;
  onChange: (input: WeldingInput, edited: WeldingField) => void;
}

export function WeldingForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<WeldingInput>, edited: WeldingField) =>
    onChange({ ...input, ...patch }, edited);

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <label className={labelClass} htmlFor="weld-type">
          Weld type
        </label>
        <div className={shellClass}>
          <select
            id="weld-type"
            className={`${inputClass} appearance-none`}
            value={input.weldType}
            onChange={(e) =>
              onChange(
                { ...input, weldType: e.target.value as WeldType },
                input.lastEdited,
              )
            }
          >
            {WELD_TYPE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <p className="text-xs text-muted-foreground">
          Fillet throat = 0.707 × size. Default: transverse single.
        </p>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-semibold text-accent">Weld properties</p>
        {(
          [
            ['lengthMm', 'Length of weld (l)', 'mm'],
            ['sizeMm', 'Size of weld (s)', 'mm'],
            ['tensileMpa', 'Tensile strength (σₜ)', 'MPa'],
            ['strengthN', 'Weld strength (P)', 'N'],
          ] as const
        ).map(([key, label, unit]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`weld-${key}`}>
              {label}
            </label>
            <div className={shellClass}>
              <input
                id={`weld-${key}`}
                className={inputClass}
                inputMode="decimal"
                value={input[key]}
                onChange={(e) => set({ [key]: e.target.value }, key)}
                autoComplete="off"
              />
              <span className={unitClass}>{unit}</span>
            </div>
            {errors[key] ? (
              <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
            ) : null}
          </div>
        ))}
        {input.weldType === 'butt_double' ? (
          <div>
            <label className={labelClass} htmlFor="weld-s2">
              Second throat (t₂)
            </label>
            <div className={shellClass}>
              <input
                id="weld-s2"
                className={inputClass}
                inputMode="decimal"
                value={input.size2Mm}
                onChange={(e) =>
                  onChange({ ...input, size2Mm: e.target.value }, 'sizeMm')
                }
                autoComplete="off"
              />
              <span className={unitClass}>mm</span>
            </div>
          </div>
        ) : null}
        {input.weldType === 'longitudinal_double' ? (
          <div>
            <label className={labelClass} htmlFor="weld-tau">
              Shear strength (τ)
            </label>
            <div className={shellClass}>
              <input
                id="weld-tau"
                className={inputClass}
                inputMode="decimal"
                value={input.shearMpa}
                onChange={(e) =>
                  onChange({ ...input, shearMpa: e.target.value }, 'tensileMpa')
                }
                placeholder="defaults to σₜ"
                autoComplete="off"
              />
              <span className={unitClass}>MPa</span>
            </div>
          </div>
        ) : null}
      </div>

      {result ? (
        <p className="text-xs text-muted-foreground">
          {result.interpretation} ({result.strengthN.toFixed(1)} N)
        </p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
