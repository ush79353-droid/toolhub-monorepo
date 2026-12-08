'use client';

import type {
  RatCageFieldErrors,
  RatCageInput,
  RatCageResult,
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
const radioRow = 'flex flex-wrap gap-3 text-sm text-accent';

interface Props {
  input: RatCageInput;
  errors: RatCageFieldErrors;
  result: RatCageResult | null;
  onChange: (input: RatCageInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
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
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          cm
        </span>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function RatCageForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RatCageInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Cage size</h3>
        <Num
          id="rc-h"
          label="Height"
          value={input.heightCm}
          error={errors.heightCm}
          onChange={(heightCm) => set({ heightCm })}
        />
        <Num
          id="rc-l"
          label="Length"
          value={input.lengthCm}
          error={errors.lengthCm}
          onChange={(lengthCm) => set({ lengthCm })}
        />
        <Num
          id="rc-w"
          label="Width"
          value={input.widthCm}
          error={errors.widthCm}
          onChange={(widthCm) => set({ widthCm })}
        />
        <div>
          <p className={labelClass}>Cage volume</p>
          <div className={readClass}>{result ? `${result.volumeL} L` : '—'}</div>
        </div>
      </div>

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Space per rat</legend>
          <div className={radioRow}>
            {(
              [
                ['57', '2 cu ft (57 L)'],
                ['71', '2.5 cu ft (71 L)'],
                ['custom', 'Custom'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="ratSpace"
                  checked={input.spaceMode === value}
                  onChange={() => set({ spaceMode: value })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        {input.spaceMode === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="rc-custom">
              Custom space per rat
            </label>
            <div className={shellClass}>
              <input
                id="rc-custom"
                className={inputClass}
                inputMode="decimal"
                value={input.customLitersPerRat}
                onChange={(e) => set({ customLitersPerRat: e.target.value })}
                aria-invalid={Boolean(errors.customLitersPerRat)}
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                L
              </span>
            </div>
            <FieldError message={errors.customLitersPerRat} />
          </div>
        ) : null}
        <div>
          <p className={labelClass}>Can fit at most</p>
          <div className={readClass}>
            {result ? `${result.maxRats} rat(s)` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
