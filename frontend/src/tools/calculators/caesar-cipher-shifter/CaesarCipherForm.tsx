'use client';

import { CaesarWheel } from './CaesarWheel';
import { normalizeShift } from './calculation';
import {
  ALPHABET_OPTIONS,
  GUIDANCE_NOTE,
  type AlphabetId,
  type CaesarCipherFieldErrors,
  type CaesarCipherInput,
  type CaesarCipherResult,
  type CipherMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const textareaClass =
  'min-h-[7.5rem] w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;
const outClass =
  'min-h-[7.5rem] w-full whitespace-pre-wrap break-words rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm text-accent';

interface Props {
  input: CaesarCipherInput;
  errors: CaesarCipherFieldErrors;
  result: CaesarCipherResult | null;
  onChange: (next: CaesarCipherInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CaesarCipherForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CaesarCipherInput>) =>
    onChange({ ...input, ...patch });

  const shiftNum = Number(String(input.shift).trim());
  const wheelShift =
    Number.isFinite(shiftNum) && Number.isInteger(shiftNum)
      ? normalizeShift(shiftNum, 26)
      : 0;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      <div>
        <label className={labelClass} htmlFor="ccs-message">
          Enter the text you want to encode or decode
        </label>
        <textarea
          id="ccs-message"
          className={textareaClass}
          value={input.message}
          onChange={(e) => set({ message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          spellCheck={false}
        />
        <FieldError message={errors.message} />
      </div>

      <div>
        <label className={labelClass} htmlFor="ccs-alphabet">
          Alphabet
        </label>
        <select
          id="ccs-alphabet"
          className={selectClass}
          value={input.alphabetId}
          onChange={(e) =>
            set({ alphabetId: e.target.value as AlphabetId })
          }
          aria-invalid={Boolean(errors.alphabetId)}
        >
          {ALPHABET_OPTIONS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>
        <FieldError message={errors.alphabetId} />
      </div>

      <div>
        <label className={labelClass} htmlFor="ccs-shift">
          Order with value
        </label>
        <input
          id="ccs-shift"
          type="text"
          inputMode="numeric"
          className={inputClass}
          value={input.shift}
          onChange={(e) => set({ shift: e.target.value })}
          aria-invalid={Boolean(errors.shift)}
          placeholder="e.g. 7"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Integer shift k. Values wrap with mod N (e.g. 29 ≡ 3 for Latin).
        </p>
        <FieldError message={errors.shift} />
      </div>

      <fieldset>
        <legend className={labelClass}>Mode</legend>
        <div className="flex flex-wrap gap-4">
          {(
            [
              ['encode', 'Encode'],
              ['decode', 'Decode'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="ccs-mode"
                className="h-4 w-4 accent-primary"
                checked={input.mode === value}
                onChange={() => set({ mode: value as CipherMode })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <CaesarWheel shift={wheelShift} mode={input.mode} />

      <div>
        <p className={labelClass}>Result</p>
        <div className={outClass} aria-live="polite">
          {result ? result.output || '∅ (empty)' : '—'}
        </div>
        {result ? (
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            <li>
              Mode: {result.mode} · Shift {result.shiftRaw} → normalized{' '}
              {result.normalizedShift} (N={result.alphabetLength})
            </li>
            <li>
              Characters: {result.characterCount} · Letters shifted:{' '}
              {result.lettersShifted}
            </li>
            <li>{result.alphabetLabel}</li>
          </ul>
        ) : null}
      </div>
    </div>
  );
}
