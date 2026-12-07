'use client';

import type {
  ChirpInterval,
  CricketChirpThermometerFieldErrors,
  CricketChirpThermometerInput,
  CricketChirpThermometerResult,
  CricketFormula,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

const FORMULAS: ReadonlyArray<{ id: CricketFormula; label: string }> = [
  { id: 'basic', label: 'Basic' },
  { id: 'field', label: 'Field cricket' },
  { id: 'snowy_tree', label: 'Snowy tree cricket' },
  { id: 'common_true_katydid', label: 'Common true katydid' },
];

interface Props {
  input: CricketChirpThermometerInput;
  errors: CricketChirpThermometerFieldErrors;
  result: CricketChirpThermometerResult | null;
  onChange: (input: CricketChirpThermometerInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CricketChirpThermometerForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CricketChirpThermometerInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Formula</legend>
          <div className="flex flex-col gap-2">
            {FORMULAS.map((f) => (
              <label
                key={f.id}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="cricket-formula"
                  checked={input.formula === f.id}
                  onChange={() => set({ formula: f.id })}
                />
                {f.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="cct-chirps">
            Cricket chirps
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="cct-chirps"
                className={inputClass}
                inputMode="numeric"
                value={input.chirps}
                onChange={(e) => set({ chirps: e.target.value })}
                aria-invalid={Boolean(errors.chirps)}
                autoComplete="off"
              />
            </div>
            <select
              className={selectClass}
              aria-label="Chirp rate interval"
              value={input.intervalSec}
              onChange={(e) =>
                set({ intervalSec: e.target.value as ChirpInterval })
              }
            >
              <option value="15">per 15 sec</option>
              <option value="60">per min</option>
            </select>
          </div>
          <FieldError message={errors.chirps} />
        </div>

        <div>
          <p className={labelClass}>Temperature</p>
          <div className={readClass}>
            {result ? `${result.tempC.toFixed(2)} °C` : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              ≈ {result.tempF.toFixed(2)} °F · {result.chirpsPerMin.toFixed(1)}{' '}
              chirps/min
            </p>
          ) : null}
        </div>
      </div>

      {result?.rangeNote ? (
        <p className="text-xs text-amber-800" role="status">
          {result.rangeNote}
        </p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
