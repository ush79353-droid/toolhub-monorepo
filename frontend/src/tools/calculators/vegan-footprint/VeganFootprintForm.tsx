'use client';

import type {
  VeganFootprintFieldErrors,
  VeganFootprintInput,
  VeganFootprintResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: VeganFootprintInput;
  errors: VeganFootprintFieldErrors;
  result: VeganFootprintResult | null;
  onChange: (input: VeganFootprintInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Read({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span>{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function VeganFootprintForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="vf-days">
            Time you&apos;ve been vegan
          </label>
          <div className={shellClass}>
            <input
              id="vf-days"
              className={inputClass}
              inputMode="decimal"
              value={input.daysVegan}
              onChange={(e) => onChange({ daysVegan: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              days
            </span>
          </div>
          <FieldError message={errors.daysVegan} />
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">You&apos;ve saved…</p>
        <Read
          label="Animal lives"
          value={result ? String(result.animalLives) : '—'}
          unit=""
        />
        <Read
          label="CO₂"
          value={result ? String(result.co2Kg) : '—'}
          unit="kg"
        />
        <Read
          label="Forests"
          value={result ? String(result.forestM2) : '—'}
          unit="m²"
        />
        <Read
          label="Grain"
          value={result ? String(result.grainKg) : '—'}
          unit="kg"
        />
        <Read
          label="Water"
          value={result ? String(result.waterL) : '—'}
          unit="L"
        />
        {result ? (
          <p className="text-sm text-accent">{result.interpretation}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {result?.disclaimer ??
            'Illustrative averages only — individual diets vary.'}
        </p>
      </div>
    </div>
  );
}
