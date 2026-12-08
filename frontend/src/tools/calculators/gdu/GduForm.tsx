'use client';

import { defaultsForUnit } from './calculation';
import type {
  GduFieldErrors,
  GduInput,
  GduResult,
  GduTempUnit,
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
const radioRowClass = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: GduInput;
  errors: GduFieldErrors;
  result: GduResult | null;
  onChange: (input: GduInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function TempField({
  id,
  label,
  value,
  onChange,
  error,
  unit,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  unit: string;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function GduForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<GduInput>) => onChange({ ...input, ...patch });
  const unitSym = input.unit === 'C' ? '°C' : '°F';

  const onUnit = (unit: GduTempUnit) => {
    const defaults = defaultsForUnit(unit);
    set({ unit, ...defaults });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Temperature unit</p>
        <div className={radioRowClass} role="radiogroup" aria-label="Unit">
          {(['C', 'F'] as const).map((u) => (
            <label key={u} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="gdu-unit"
                checked={input.unit === u}
                onChange={() => onUnit(u)}
              />
              {u === 'C' ? 'Celsius' : 'Fahrenheit'}
            </label>
          ))}
        </div>
        <TempField
          id="gdu-crop"
          label="Maximum growing temperature"
          value={input.maxCropTemp}
          onChange={(maxCropTemp) => set({ maxCropTemp })}
          error={errors.maxCropTemp}
          unit={unitSym}
        />
        <TempField
          id="gdu-base"
          label="Base temperature"
          value={input.baseTemp}
          onChange={(baseTemp) => set({ baseTemp })}
          error={errors.baseTemp}
          unit={unitSym}
        />
        <TempField
          id="gdu-max"
          label="Daily maximum temperature"
          value={input.maxTemp}
          onChange={(maxTemp) => set({ maxTemp })}
          error={errors.maxTemp}
          unit={unitSym}
        />
        <TempField
          id="gdu-min"
          label="Daily minimum temperature"
          value={input.minTemp}
          onChange={(minTemp) => set({ minTemp })}
          error={errors.minTemp}
          unit={unitSym}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Result</p>
        <div>
          <p className={labelClass}>Growing degree units (GDU)</p>
          <div className={readClass}>
            {result
              ? `${result.gdu} ${result.unit === 'C' ? '°C-days' : '°F-days'}`
              : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <div className="rounded-xl border border-border bg-white p-3 text-sm text-muted-foreground sm:p-4">
          <p className="font-medium text-accent">{result.interpretation}</p>
          <p className="mt-2 text-xs">{result.disclaimer}</p>
        </div>
      ) : null}
    </div>
  );
}
