'use client';

import type {
  EvenParityBitFieldErrors,
  EvenParityBitInput,
  EvenParityBitResult,
  EvenParityMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: EvenParityBitInput;
  errors: EvenParityBitFieldErrors;
  result: EvenParityBitResult | null;
  onChange: (next: EvenParityBitInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function EvenParityBitForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<EvenParityBitInput>) =>
    onChange({ ...input, ...patch });

  const setMode = (mode: EvenParityMode) => set({ mode });

  const copyFinal = async () => {
    if (!result?.finalMessage) return;
    try {
      await navigator.clipboard.writeText(result.finalMessage);
    } catch {
      /* clipboard may be unavailable */
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <fieldset>
        <legend className={labelClass}>What to do?</legend>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              ['generate', 'Generate'],
              ['check', 'Check'],
            ] as const
          ).map(([value, label]) => {
            const selected = input.mode === value;
            return (
              <label
                key={value}
                className={`flex h-11 cursor-pointer items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors ${
                  selected
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-white text-accent hover:bg-muted/40'
                }`}
              >
                <input
                  type="radio"
                  name="epb-mode"
                  className="sr-only"
                  checked={selected}
                  onChange={() => setMode(value)}
                />
                {label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="epb-message">
          Message
        </label>
        <input
          id="epb-message"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          spellCheck={false}
          className={`${inputClass} ${errors.message ? 'border-rose-400' : ''}`}
          value={input.message}
          placeholder={
            input.mode === 'generate'
              ? 'Enter binary message (e.g. 101101)'
              : 'Enter binary message to check (e.g. 101101)'
          }
          onChange={(e) => set({ message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
        />
        <FieldError message={errors.message} />
      </div>

      <div>
        <label className={labelClass} htmlFor="epb-position">
          Parity Bit Position
        </label>
        <input
          id="epb-position"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          className={`${inputClass} ${errors.position ? 'border-rose-400' : ''}`}
          value={input.position}
          placeholder={
            input.mode === 'generate'
              ? 'Default: append (length + 1)'
              : 'Default: last bit'
          }
          onChange={(e) => set({ position: e.target.value })}
          aria-invalid={Boolean(errors.position)}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          1-based indexing from the left (position 1 = first character). Generate
          allows 1…length+1; Check allows 1…length. Leave blank to use the
          default.
        </p>
        <FieldError message={errors.position} />
      </div>

      <div aria-live="polite" aria-atomic="true">
        {result ? (
          <div
            className={`space-y-3 rounded-xl border px-4 py-4 ${
              result.mode === 'check' && result.isValid === false
                ? 'border-amber-200 bg-amber-50'
                : 'border-emerald-200 bg-emerald-50'
            }`}
          >
            <p
              className={`text-base font-semibold ${
                result.mode === 'check' && result.isValid === false
                  ? 'text-amber-950'
                  : 'text-emerald-900'
              }`}
            >
              {result.statusLabel}
            </p>
            <dl className="grid gap-2 text-sm text-accent sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">
                  {result.mode === 'generate' ? 'Original message' : 'Received message'}
                </dt>
                <dd className="break-all font-mono">{result.originalMessage}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Number of 1s</dt>
                <dd className="font-mono tabular-nums">{result.onesCount}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Parity bit position
                </dt>
                <dd className="font-mono tabular-nums">{result.position}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  {result.mode === 'generate'
                    ? 'Generated parity bit'
                    : 'Bit at position'}
                </dt>
                <dd className="font-mono">{result.parityBit}</dd>
              </div>
            </dl>
            <div>
              <p className="text-xs text-muted-foreground">
                {result.mode === 'generate' ? 'Final message' : 'Checked message'}
              </p>
              <div className="mt-1 flex flex-wrap items-start gap-2">
                <code className="max-w-full flex-1 overflow-x-auto rounded-lg border border-border bg-white px-3 py-2 font-mono text-sm text-primary">
                  {result.finalMessage}
                </code>
                <button
                  type="button"
                  className="h-9 shrink-0 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent hover:bg-muted/40"
                  onClick={() => void copyFinal()}
                >
                  Copy
                </button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Total number of 1s: {result.totalOnes}. {result.explanation}
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-6 text-center text-sm text-muted-foreground">
            Enter a binary message to {input.mode === 'generate' ? 'generate' : 'check'}{' '}
            even parity.
          </div>
        )}
      </div>
    </div>
  );
}
