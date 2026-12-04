'use client';

import type {
  NumberBase,
  ParityFieldErrors,
  ParityInput,
  ParityResult,
  ParityType,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: ParityInput;
  errors: ParityFieldErrors;
  result: ParityResult | null;
  onChange: (next: ParityInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ParityForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<ParityInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <fieldset>
        <legend className={labelClass}>Type of parity</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(
            [
              [
                'mathematics',
                'Mathematics',
                'Determine whether an integer is even or odd.',
              ],
              [
                'computer-science',
                'Computer Science',
                'Calculate parity by counting 1 bits in a binary representation.',
              ],
            ] as const
          ).map(([value, label, hint]) => {
            const selected = input.parityType === value;
            return (
              <label
                key={value}
                className={`flex cursor-pointer flex-col justify-center rounded-lg border px-3 py-2.5 transition-colors ${
                  selected
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-white text-accent hover:bg-muted/40'
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-medium">
                  <input
                    type="radio"
                    name="parity-type"
                    className="sr-only"
                    checked={selected}
                    onChange={() => set({ parityType: value as ParityType })}
                  />
                  {label}
                </span>
                <span className="mt-0.5 text-[11px] font-normal text-muted-foreground">
                  {hint}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="parity-base">
          Number base
        </label>
        <select
          id="parity-base"
          className={selectClass}
          value={input.numberBase}
          onChange={(e) => set({ numberBase: e.target.value as NumberBase })}
        >
          <option value="10">10 — Decimal</option>
          <option value="2">2 — Binary</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="parity-number">
          Number
        </label>
        <input
          id="parity-number"
          type="text"
          inputMode={input.numberBase === '2' ? 'numeric' : 'text'}
          autoComplete="off"
          spellCheck={false}
          className={`${inputClass} ${errors.number ? 'border-rose-400' : ''}`}
          value={input.number}
          placeholder="Enter a number"
          onChange={(e) => set({ number: e.target.value })}
          aria-invalid={Boolean(errors.number)}
        />
        <FieldError message={errors.number} />
      </div>

      <div aria-live="polite" aria-atomic="true">
        {result ? (
          <div
            className={`space-y-3 rounded-xl border px-4 py-4 ${
              result.parity === 'Even'
                ? 'border-emerald-200 bg-emerald-50'
                : 'border-sky-200 bg-sky-50'
            }`}
          >
            <p
              className={`text-base font-semibold ${
                result.parity === 'Even' ? 'text-emerald-900' : 'text-sky-950'
              }`}
            >
              {result.parityType === 'mathematics'
                ? `Parity Result: ${result.parity}`
                : `Binary Parity Result: ${result.statusLabel}`}
            </p>
            <dl className="grid gap-2 text-sm text-accent sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">Number</dt>
                <dd className="break-all font-mono">{result.inputDisplay}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Number base</dt>
                <dd className="font-mono">{result.numberBase}</dd>
              </div>
              {result.parityType === 'mathematics' ? (
                <div>
                  <dt className="text-xs text-muted-foreground">
                    Remainder (n mod 2)
                  </dt>
                  <dd className="font-mono tabular-nums">{result.remainder}</dd>
                </div>
              ) : null}
              {result.binaryRepresentation != null ? (
                <div className="sm:col-span-2">
                  <dt className="text-xs text-muted-foreground">
                    Binary representation
                  </dt>
                  <dd className="break-all font-mono">
                    {result.binaryRepresentation}
                  </dd>
                </div>
              ) : null}
              {result.onesCount != null ? (
                <>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Number of 1 bits
                    </dt>
                    <dd className="font-mono tabular-nums">{result.onesCount}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Ones mod 2
                    </dt>
                    <dd className="font-mono tabular-nums">{result.remainder}</dd>
                  </div>
                </>
              ) : null}
              <div>
                <dt className="text-xs text-muted-foreground">Result</dt>
                <dd className="font-semibold">{result.statusLabel}</dd>
              </div>
            </dl>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
            Enter a number to calculate{' '}
            {input.parityType === 'mathematics'
              ? 'even/odd parity'
              : 'binary bit-count parity'}
            .
          </div>
        )}
      </div>

      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
      <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
    </div>
  );
}
