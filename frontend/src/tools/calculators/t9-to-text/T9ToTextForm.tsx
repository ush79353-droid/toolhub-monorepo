'use client';

import * as React from 'react';
import { T9Keypad } from './T9Keypad';
import {
  GUIDANCE_T9_TO_TEXT,
  GUIDANCE_TEXT_TO_T9,
  type ConversionMode,
  type T9FieldErrors,
  type T9ToTextInput,
  type T9ToTextResult,
} from './types';

async function copyExact(text: string): Promise<boolean> {
  if (!text || typeof window === 'undefined') return false;
  try {
    if (window.isSecureContext && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const textareaClass =
  'min-h-[6.5rem] w-full resize-y rounded-lg border border-border bg-white px-3 py-2 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const readonlyClass =
  'min-h-[5.5rem] w-full resize-y rounded-lg border border-border bg-muted/30 px-3 py-2 font-mono text-sm text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: T9ToTextInput;
  errors: T9FieldErrors;
  result: T9ToTextResult | null;
  onChange: (next: T9ToTextInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function T9ToTextForm({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState(false);
  const isT9 = input.mode === 't9-to-text';

  const patch = (partial: Partial<T9ToTextInput>) =>
    onChange({ ...input, ...partial });

  const setMode = (mode: ConversionMode) => {
    if (mode === input.mode) return;
    // Keep both buffers; clear only selection state tied to T9→text.
    patch({
      mode,
      selectedAlternatives: mode === 't9-to-text' ? input.selectedAlternatives : {},
    });
  };

  const appendDigit = (digit: string) => {
    if (!isT9) return;
    patch({ t9Input: `${input.t9Input}${digit}` });
  };

  const appendSpace = () => {
    if (!isT9) return;
    // 0 key inserts a space separator between words
    if (input.t9Input.length === 0) return;
    if (input.t9Input.endsWith(' ')) return;
    patch({ t9Input: `${input.t9Input} ` });
  };

  const selectAlternative = (tokenIndex: number, word: string) => {
    patch({
      selectedAlternatives: {
        ...input.selectedAlternatives,
        [String(tokenIndex)]: word,
      },
    });
  };

  const handleCopy = async () => {
    if (!result?.output) return;
    const ok = await copyExact(result.output);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 1500);
  };

  const ambiguousTokens =
    result?.tokens
      .map((t, index) => ({ t, index }))
      .filter(({ t }) => t.alternatives.length > 1) ?? [];

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="mb-2 text-[13px] font-medium text-accent">
          I want to translate…
        </p>
        <div
          className="grid grid-cols-2 gap-2"
          role="radiogroup"
          aria-label="Conversion direction"
        >
          {(
            [
              ['t9-to-text', 'T9 to text'],
              ['text-to-t9', 'Text to T9'],
            ] as const
          ).map(([value, label]) => {
            const active = input.mode === value;
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setMode(value)}
                className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                    : 'border-border bg-white text-accent hover:border-primary/40'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="t9-input">
          {isT9 ? 'Enter T9 numbers' : 'Enter text to convert'}
        </label>
        <textarea
          id="t9-input"
          className={textareaClass}
          value={isT9 ? input.t9Input : input.textInput}
          onChange={(e) =>
            patch(
              isT9
                ? { t9Input: e.target.value, selectedAlternatives: {} }
                : { textInput: e.target.value }
            )
          }
          placeholder={
            isT9
              ? 'Enter your T9 numeric sequence...'
              : 'Type or paste your text here...'
          }
          spellCheck={!isT9}
          autoComplete="off"
          inputMode={isT9 ? 'numeric' : 'text'}
        />
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {isT9 ? GUIDANCE_T9_TO_TEXT : GUIDANCE_TEXT_TO_T9}
        </p>
      </div>

      <div className={sectionClass}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-[13px] font-medium text-accent">T9 keypad</p>
          {!isT9 ? (
            <p className="text-[11px] text-muted-foreground">
              Keypad available in T9 to text mode
            </p>
          ) : null}
        </div>
        <T9Keypad
          disabled={!isT9}
          onDigit={appendDigit}
          onSpace={appendSpace}
        />
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="t9-out">
            Converted result
          </label>
          <button
            type="button"
            onClick={() => void handleCopy()}
            disabled={!result?.output}
            className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <textarea
          id="t9-out"
          className={readonlyClass}
          value={result?.output ?? ''}
          readOnly
          placeholder="Converted output appears here…"
          aria-live="polite"
        />
        {result?.unmatchedCount ? (
          <p className="mt-2 text-[11px] text-amber-800">
            {result.unmatchedCount} sequence
            {result.unmatchedCount === 1 ? '' : 's'} had no dictionary match
            and {result.unmatchedCount === 1 ? 'was' : 'were'} left unchanged.
            Try commas for multi-tap or check for typos.
          </p>
        ) : null}
        {result ? (
          <p className="mt-2 text-[11px] text-muted-foreground">
            Mode: {result.modeLabel}
          </p>
        ) : null}
      </div>

      {ambiguousTokens.length > 0 ? (
        <div className={sectionClass}>
          <p className="mb-2 text-[13px] font-medium text-accent">
            Alternative interpretations
          </p>
          <p className="mb-3 text-xs text-muted-foreground">
            These sequences are textonyms—pick the word you meant.
          </p>
          <div className="space-y-3">
            {ambiguousTokens.map(({ t, index }) => (
              <div key={`${t.raw}-${index}`}>
                <p className="mb-1.5 font-mono text-xs text-muted-foreground">
                  {t.raw}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.alternatives.map((word) => {
                    const active = t.value === word;
                    return (
                      <button
                        key={word}
                        type="button"
                        onClick={() => selectAlternative(index, word)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                          active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-white text-accent hover:border-primary/40'
                        }`}
                      >
                        {word}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
