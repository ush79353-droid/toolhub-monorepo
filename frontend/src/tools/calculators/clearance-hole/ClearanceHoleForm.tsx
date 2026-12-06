'use client';

import type {
  ClearanceHoleFieldErrors,
  ClearanceHoleInput,
  ClearanceHoleResult,
  FitClass,
  MetricScrewSize,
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

const SIZES: MetricScrewSize[] = [
  'M1.6',
  'M2',
  'M2.5',
  'M3',
  'M4',
  'M5',
  'M6',
  'M8',
  'M10',
  'custom',
];

interface Props {
  input: ClearanceHoleInput;
  errors: ClearanceHoleFieldErrors;
  result: ClearanceHoleResult | null;
  onChange: (input: ClearanceHoleInput) => void;
}

export function ClearanceHoleForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ClearanceHoleInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Standard metric sizes use ASME B18.2.8 recommended drill sizes. Custom
        diameters use Omni&apos;s average of fastener and head diameters.
      </p>

      <div>
        <label className={labelClass} htmlFor="ch-size">
          Fastener diameter
        </label>
        <select
          id="ch-size"
          className={selectClass}
          value={input.screwSize}
          onChange={(e) =>
            set({ screwSize: e.target.value as MetricScrewSize })
          }
        >
          {SIZES.map((s) => (
            <option key={s} value={s}>
              {s === 'custom' ? 'Custom…' : s}
            </option>
          ))}
        </select>
      </div>

      {input.screwSize === 'custom' ? (
        <div>
          <label className={labelClass} htmlFor="ch-custom">
            Custom fastener diameter
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="ch-custom"
                className={inputClass}
                inputMode="decimal"
                value={input.customDiameter}
                onChange={(e) => set({ customDiameter: e.target.value })}
                aria-invalid={Boolean(errors.customDiameter)}
                autoComplete="off"
              />
            </div>
            <select
              className="h-11 w-[5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm"
              value={input.unit}
              aria-label="Diameter unit"
              onChange={(e) =>
                set({ unit: e.target.value as ClearanceHoleInput['unit'] })
              }
            >
              <option value="mm">mm</option>
              <option value="in">in</option>
            </select>
          </div>
          {errors.customDiameter ? (
            <p className="mt-1 text-xs text-rose-600">{errors.customDiameter}</p>
          ) : null}
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="ch-head">
          Fastener head diameter
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="ch-head"
              className={inputClass}
              inputMode="decimal"
              value={input.headDiameter}
              onChange={(e) => set({ headDiameter: e.target.value })}
              aria-invalid={Boolean(errors.headDiameter)}
              autoComplete="off"
            />
          </div>
          <span className="flex h-11 items-center text-sm text-muted-foreground">
            {input.unit}
          </span>
        </div>
        {errors.headDiameter ? (
          <p className="mt-1 text-xs text-rose-600">{errors.headDiameter}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ch-fit">
          Fit class
        </label>
        <select
          id="ch-fit"
          className={selectClass}
          value={input.fitClass}
          onChange={(e) => set({ fitClass: e.target.value as FitClass })}
          disabled={input.screwSize === 'custom'}
        >
          <option value="close">Close</option>
          <option value="normal">Normal</option>
          <option value="loose">Loose</option>
        </select>
        {input.screwSize === 'custom' ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Fit class applies to ASME chart sizes. Custom uses the average
            formula.
          </p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Clearance hole Dh</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.clearanceMm} mm` : '—'}
          </span>
        </div>
        {result ? (
          <p className="pb-1 text-xs text-muted-foreground">
            Method: {result.method === 'asme-chart' ? 'ASME chart' : 'Average formula'}
          </p>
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
