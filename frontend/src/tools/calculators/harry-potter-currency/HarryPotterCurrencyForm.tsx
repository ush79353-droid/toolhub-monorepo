'use client';

import {
  DENOMINATION_LABELS,
  EXAMPLE_PRESETS,
  type CalcMode,
  type Denomination,
  type HarryPotterCurrencyFieldErrors,
  type HarryPotterCurrencyInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: HarryPotterCurrencyInput;
  errors: HarryPotterCurrencyFieldErrors;
  onChange: (next: HarryPotterCurrencyInput) => void;
}

export function HarryPotterCurrencyForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<HarryPotterCurrencyInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Conversion mode</p>
        <div
          className="mt-2 grid grid-cols-2 gap-2"
          role="radiogroup"
          aria-label="Conversion mode"
        >
          {(
            [
              ['mixed', 'Mixed coins'],
              ['fromDenomination', 'One denomination'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={input.mode === value}
              className={`h-11 rounded-lg border text-sm font-medium transition-colors ${
                input.mode === value
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border bg-white text-muted-foreground hover:bg-muted/20'
              }`}
              onClick={() => set({ mode: value as CalcMode })}
            >
              {label}
            </button>
          ))}
        </div>
        <p className={hintClass}>
          Mixed mode totals Galleons, Sickles, and Knuts together, then
          normalizes. One-denomination mode converts a single coin count into
          the full wizarding breakdown.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-accent hover:bg-muted/20"
            onClick={() => set(ex.patch)}
          >
            {ex.label}
          </button>
        ))}
      </div>

      {input.mode === 'mixed' ? (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">
            Enter your wizarding money
          </p>
          <p className={hintClass}>
            Enter how many Galleons, Sickles, and Knuts you have to calculate
            their total wizarding value. Excess Sickles or Knuts are normalized
            automatically.
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <CoinField
              id="hp-galleons"
              label="Galleons"
              value={input.galleons}
              error={errors.galleons}
              onChange={(v) => set({ galleons: v })}
            />
            <CoinField
              id="hp-sickles"
              label="Sickles"
              value={input.sickles}
              error={errors.sickles}
              onChange={(v) => set({ sickles: v })}
            />
            <CoinField
              id="hp-knuts"
              label="Knuts"
              value={input.knuts}
              error={errors.knuts}
              onChange={(v) => set({ knuts: v })}
            />
          </div>
        </div>
      ) : (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">
            Convert from one denomination
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="hp-from-denom">
                Starting coin
              </label>
              <select
                id="hp-from-denom"
                className={inputClass}
                value={input.fromDenomination}
                onChange={(e) =>
                  set({
                    fromDenomination: e.target.value as Denomination,
                  })
                }
              >
                {(Object.keys(DENOMINATION_LABELS) as Denomination[]).map(
                  (d) => (
                    <option key={d} value={d}>
                      {DENOMINATION_LABELS[d]}
                    </option>
                  )
                )}
              </select>
            </div>
            <CoinField
              id="hp-from-amount"
              label={`Amount (${DENOMINATION_LABELS[input.fromDenomination]})`}
              value={input.fromAmount}
              error={errors.fromAmount}
              onChange={(v) => set({ fromAmount: v })}
            />
          </div>
        </div>
      )}

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}

function CoinField({
  id,
  label,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        className={inputClass}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : (
        <p className={hintClass}>Nonnegative whole coins</p>
      )}
    </div>
  );
}
