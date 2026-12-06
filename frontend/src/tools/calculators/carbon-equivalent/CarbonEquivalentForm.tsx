'use client';

import type {
  CarbonEquivalentFieldErrors,
  CarbonEquivalentInput,
  CarbonEquivalentResult,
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

const FIELDS: {
  key: keyof CarbonEquivalentInput;
  label: string;
}[] = [
  { key: 'c', label: 'Carbon (C)' },
  { key: 'mn', label: 'Manganese (Mn)' },
  { key: 'si', label: 'Silicon (Si)' },
  { key: 'cr', label: 'Chromium (Cr)' },
  { key: 'mo', label: 'Molybdenum (Mo)' },
  { key: 'v', label: 'Vanadium (V)' },
  { key: 'cu', label: 'Copper (Cu)' },
  { key: 'ni', label: 'Nickel (Ni)' },
  { key: 'b', label: 'Boron (B)' },
];

interface Props {
  input: CarbonEquivalentInput;
  errors: CarbonEquivalentFieldErrors;
  result: CarbonEquivalentResult | null;
  onChange: (input: CarbonEquivalentInput) => void;
}

export function CarbonEquivalentForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (key: keyof CarbonEquivalentInput, value: string) =>
    onChange({ ...input, [key]: value });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter alloy composition in weight percent. Use 0 for absent elements.
        Educational weldability estimate only.
      </p>

      <div className="space-y-3">
        <p className="text-[13px] font-semibold text-accent">
          Alloy composition of steel by weight %
        </p>
        {FIELDS.map(({ key, label }) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`ce-${key}`}>
              {label}
            </label>
            <div className={shellClass}>
              <input
                id={`ce-${key}`}
                className={inputClass}
                inputMode="decimal"
                value={input[key]}
                onChange={(e) => set(key, e.target.value)}
                aria-invalid={Boolean(errors[key])}
                autoComplete="off"
              />
              <span className={unitClass}>wt %</span>
            </div>
            {errors[key] ? (
              <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
            ) : null}
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <p className="mb-1 text-[13px] font-semibold text-accent">
          Carbon equivalent of steel by weight %
        </p>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">CE (AWS)</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.ceAws : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">CE (IIW)</span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result ? result.ceIiw : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">CE (JWES)</span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result ? result.ceJwes : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            Critical metal parameter (Pcm)
          </span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result ? result.pcm : '—'}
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
