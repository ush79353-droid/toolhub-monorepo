'use client';

import * as React from 'react';
import { formatEntropyResult } from './calculation';
import {
  DEFAULT_SYMBOLS,
  GUIDANCE_NOTE,
  type PasswordEntropyInput,
  type PasswordEntropyResult,
  type PeFieldErrors,
  type StrengthTier,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm text-primary outline-none';

interface Props {
  input: PasswordEntropyInput;
  errors: PeFieldErrors;
  result: PasswordEntropyResult | null;
  onChange: (next: PasswordEntropyInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function strengthBarClass(tier: StrengthTier): string {
  switch (tier) {
    case 'very-weak':
      return 'w-[15%] bg-destructive';
    case 'weak':
      return 'w-[30%] bg-orange-500';
    case 'moderate':
      return 'w-[50%] bg-amber-400';
    case 'strong':
      return 'w-[75%] bg-emerald-500';
    case 'very-strong':
      return 'w-full bg-emerald-600';
  }
}

export function PasswordEntropyForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<PasswordEntropyInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>Characters and numbers</p>
        <div className="space-y-2">
          {(
            [
              ['lowercase', 'Lowercase letters (a–z)', '26'],
              ['uppercase', 'Uppercase letters (A–Z)', '26'],
              ['digits', 'Digits (0–9)', '10'],
              [
                'symbols',
                `Symbols (${DEFAULT_SYMBOLS.length} unique, no space)`,
                String(DEFAULT_SYMBOLS.length),
              ],
            ] as const
          ).map(([key, label, count]) => (
            <label
              key={key}
              className="flex cursor-pointer items-center justify-between gap-3 text-sm text-accent"
            >
              <span className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={input[key]}
                  onChange={(e) => patch({ [key]: e.target.checked })}
                />
                {label}
              </span>
              <span className="text-xs text-muted-foreground">+{count}</span>
            </label>
          ))}
        </div>
        <FieldError message={errors.pool} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="pe-len">
          Password length
        </label>
        <input
          id="pe-len"
          className={inputClass}
          inputMode="numeric"
          value={input.length}
          onChange={(e) => patch({ length: e.target.value })}
          placeholder="e.g. 12"
        />
        <FieldError message={errors.length} />
      </div>

      <details
        className={sectionClass}
        open={input.customEnabled}
        onToggle={(e) => {
          const open = (e.target as HTMLDetailsElement).open;
          if (open !== input.customEnabled) {
            patch({ customEnabled: open });
          }
        }}
      >
        <summary className="cursor-pointer text-[13px] font-medium text-accent">
          Custom characters
        </summary>
        <div className="mt-3 space-y-2">
          <p className="text-xs text-muted-foreground">
            Extra glyphs are unioned into the pool. Characters already covered
            by enabled categories are not counted twice. Whitespace is ignored.
            Shared results never include these glyphs—only the unique count.
          </p>
          <textarea
            className="min-h-[4.5rem] w-full resize-y rounded-lg border border-border bg-white px-3 py-2 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
            value={input.customChars}
            onChange={(e) =>
              patch({ customChars: e.target.value, customEnabled: true })
            }
            placeholder="Optional extra characters…"
            spellCheck={false}
            aria-label="Custom characters"
          />
          {result ? (
            <p className="text-xs text-muted-foreground">
              Unique custom characters added to pool:{' '}
              <strong className="text-accent">{result.customUniqueCount}</strong>
            </p>
          ) : null}
        </div>
      </details>

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Result</p>
        <div>
          <p className={labelClass}>Password entropy</p>
          <input
            type="text"
            readOnly
            className={`${resultInputClass} text-base font-semibold`}
            value={
              result ? formatEntropyResult(result.entropyBits) : ''
            }
            placeholder="—"
            aria-live="polite"
          />
        </div>

        {result ? (
          <>
            <div className="mt-3">
              <p className={labelClass}>Estimated strength</p>
              <p className="mb-1.5 text-sm font-medium text-accent">
                {result.strengthLabel}
              </p>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full transition-all ${strengthBarClass(result.strengthTier)}`}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-muted-foreground">
                Thresholds: &lt;28 very weak · 28–35 weak · 36–59 moderate ·
                60–79 strong · ≥80 very strong (theoretical uniform pool).
              </p>
            </div>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <p className={labelClass}>Character pool (N)</p>
                <input
                  type="text"
                  readOnly
                  className={resultInputClass}
                  value={`${result.poolSize} characters`}
                />
              </div>
              <div>
                <p className={labelClass}>Password length (L)</p>
                <input
                  type="text"
                  readOnly
                  className={resultInputClass}
                  value={`${result.length} characters`}
                />
              </div>
            </div>

            <div className="mt-3">
              <p className={labelClass}>Possible combinations (N^L)</p>
              <input
                type="text"
                readOnly
                className={resultInputClass}
                value={result.combinationsDisplay}
              />
            </div>

            <div className="mt-3 space-y-1 text-xs text-muted-foreground">
              <p>
                <span className="font-medium text-accent">Formula:</span>{' '}
                {result.formula}
              </p>
              <p>
                <span className="font-medium text-accent">Substitution:</span>{' '}
                {result.substitution}
              </p>
              <p>
                Brute-force search space is N^L guesses in the worst case for
                this pool—actual crack time depends on hashing, hardware, and
                attack strategy, not this number alone.
              </p>
            </div>
          </>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Configure a non-empty character pool and a positive length to see
            entropy.
          </p>
        )}
      </div>
    </div>
  );
}
