'use client';

import { ArrowLeftRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  PRESETS,
  WEIGHT_UNITS,
  type WeightFieldErrors,
  type WeightInput,
  type WeightUnitId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 font-mono text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring sm:min-w-[10rem]';

interface Props {
  input: WeightInput;
  errors: WeightFieldErrors;
  onChange: (next: WeightInput) => void;
  onSwap: () => void;
  onClear: () => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function WeightForm({
  input,
  errors,
  onChange,
  onSwap,
  onClear,
}: Props) {
  const set = (patch: Partial<WeightInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-sky-200/80 bg-sky-50/80 px-3.5 py-3 text-xs leading-relaxed text-sky-950/90">
        Modify the values and click Calculate (or change a field) to convert.
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="wt-value">
          Value
        </label>
        <input
          id="wt-value"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          className={inputClass}
          value={input.value}
          placeholder="1"
          aria-invalid={Boolean(errors.value)}
          onChange={(e) => set({ value: e.target.value })}
        />
        <FieldError message={errors.value} />
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <div>
          <label className={labelClass} htmlFor="wt-from">
            From
          </label>
          <select
            id="wt-from"
            className={selectClass}
            value={input.fromUnit}
            aria-invalid={Boolean(errors.fromUnit)}
            onChange={(e) =>
              set({ fromUnit: e.target.value as WeightUnitId })
            }
          >
            {WEIGHT_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.fromUnit} />
        </div>

        <div className="flex justify-center pb-0.5">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-11 w-11 shrink-0"
            aria-label="Swap units"
            onClick={onSwap}
          >
            <ArrowLeftRight className="h-4 w-4" />
          </Button>
        </div>

        <div>
          <label className={labelClass} htmlFor="wt-to">
            To
          </label>
          <select
            id="wt-to"
            className={selectClass}
            value={input.toUnit}
            aria-invalid={Boolean(errors.toUnit)}
            onChange={(e) => set({ toUnit: e.target.value as WeightUnitId })}
          >
            {WEIGHT_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.toUnit} />
        </div>
      </div>

      <div>
        <p className="mb-1.5 text-[13px] font-medium text-accent">Presets</p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className="rounded-full border border-border bg-muted/40 px-3 py-1.5 text-xs font-medium text-accent hover:bg-muted"
              onClick={() =>
                set({ fromUnit: preset.from, toUnit: preset.to })
              }
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={onClear}>
          Clear
        </Button>
      </div>
    </div>
  );
}
