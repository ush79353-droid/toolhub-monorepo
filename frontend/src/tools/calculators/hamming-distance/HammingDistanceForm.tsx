'use client';

import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  MAX_BINARY_BITS,
  type HammingDistanceFieldErrors,
  type HammingDistanceInput,
  type HammingDistanceResult,
  type InputSystem,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 font-mono text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';

interface Props {
  input: HammingDistanceInput;
  errors: HammingDistanceFieldErrors;
  result: HammingDistanceResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<HammingDistanceInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HammingDistanceForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  const isBinary = input.inputSystem === 'binary';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <fieldset className={sectionClass}>
        <legend className={headingClass}>Input system</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          {(
            [
              { id: 'binary', label: `Binary (up to ${MAX_BINARY_BITS} bits)` },
              { id: 'decimal', label: 'Decimal' },
            ] as const
          ).map((opt) => (
            <label
              key={opt.id}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="hd-input-system"
                checked={input.inputSystem === opt.id}
                onChange={() =>
                  onEdit({ inputSystem: opt.id as InputSystem })
                }
              />
              {opt.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="hd-msg1">
            Message 1
            <InfoTooltip
              content={
                isBinary
                  ? `Binary digits 0/1 only, max ${MAX_BINARY_BITS} bits. Length must match Message 2.`
                  : 'Non-negative whole number. Converted to binary before comparison.'
              }
            />
          </label>
          <input
            id="hd-msg1"
            type="text"
            inputMode={isBinary ? 'numeric' : 'numeric'}
            className={inputClass}
            value={input.message1}
            placeholder={isBinary ? 'e.g. 1011101' : 'e.g. 25'}
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => onEdit({ message1: e.target.value })}
          />
          <FieldError message={errors.message1} />
        </div>

        <div>
          <label className={labelClass} htmlFor="hd-msg2">
            Message 2
            <InfoTooltip
              content={
                isBinary
                  ? `Binary digits 0/1 only, max ${MAX_BINARY_BITS} bits. Length must match Message 1.`
                  : 'Non-negative whole number. Converted to binary before comparison.'
              }
            />
          </label>
          <input
            id="hd-msg2"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.message2}
            placeholder={isBinary ? 'e.g. 1001001' : 'e.g. 30'}
            spellCheck={false}
            autoComplete="off"
            onChange={(e) => onEdit({ message2: e.target.value })}
          />
          <FieldError message={errors.message2} />
        </div>
      </div>

      <div className={outClass}>
        <h3 className={headingClass}>Hamming Distance</h3>
        {result ? (
          <div className="space-y-3 text-sm text-accent" aria-live="polite">
            <p className="text-3xl font-semibold tabular-nums">
              {result.distance}
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>
                Message 1: <span className="font-mono">{result.message1}</span>
              </li>
              <li>
                Message 2: <span className="font-mono">{result.message2}</span>
              </li>
              <li>
                Binary 1:{' '}
                <span className="font-mono">{result.binaryMessage1}</span>
              </li>
              <li>
                Binary 2:{' '}
                <span className="font-mono">{result.binaryMessage2}</span>
              </li>
              <li>Different positions: {result.distance}</li>
              <li>Compared bits: {result.comparedBits}</li>
              {result.differingPositions.length > 0 ? (
                <li>
                  Positions (1-based): {result.differingPositions.join(', ')}
                </li>
              ) : null}
            </ul>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
            <pre className="whitespace-pre-wrap rounded-lg border border-border/60 bg-white/70 px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
              {result.breakdownText}
            </pre>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            {incomplete
              ? EMPTY_RESULT_MESSAGE
              : 'Unable to calculate Hamming distance.'}
          </p>
        )}
      </div>
    </div>
  );
}
