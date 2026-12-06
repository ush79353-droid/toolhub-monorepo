'use client';

import type { CfmFieldErrors, CfmInput, CfmResult } from './types';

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
  input: CfmInput;
  errors: CfmFieldErrors;
  result: CfmResult | null;
  onChange: (input: CfmInput) => void;
}

export function CfmForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<CfmInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate required ventilation airflow from room size and air changes per
        hour. Educational worksheet only.
      </p>

      <div className="space-y-3">
        <p className="text-[13px] font-semibold text-accent">Room dimensions</p>
        {(
          [
            ['lengthM', 'Length', 'm'],
            ['widthM', 'Width', 'm'],
            ['floorAreaM2', 'Floor area', 'm²'],
            ['ceilingHeightM', 'Ceiling height', 'm'],
            ['volumeM3', 'Volume', 'm³'],
          ] as const
        ).map(([key, label, unit]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`cfm-${key}`}>
              {label}
            </label>
            <div className={shellClass}>
              <input
                id={`cfm-${key}`}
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

      <div className="space-y-3">
        <p className="text-[13px] font-semibold text-accent">
          Airflow requirements
        </p>
        <div>
          <label className={labelClass} htmlFor="cfm-ach">
            Air changes per hour (ACH)
          </label>
          <div className={shellClass}>
            <input
              id="cfm-ach"
              className={inputClass}
              inputMode="decimal"
              value={input.ach}
              onChange={(e) => set({ ach: e.target.value })}
              aria-invalid={Boolean(errors.ach)}
              autoComplete="off"
            />
          </div>
          {errors.ach ? (
            <p className="mt-1 text-xs text-rose-600">{errors.ach}</p>
          ) : null}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Required airflow (CFM)
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.cfm : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Airflow rate (m³/s)
          </span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result ? result.airflowM3s : '—'}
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
