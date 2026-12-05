'use client';

import * as React from 'react';
import {
  GUIDANCE_NOTE,
  type B64FieldErrors,
  type Base64Input,
  type Base64Mode,
  type Base64Result,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const textareaClass =
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const readonlyClass =
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: Base64Input;
  errors: B64FieldErrors;
  result: Base64Result | null;
  onChange: (next: Base64Input) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function Base64Form({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<Base64Input>) =>
    onChange({ ...input, ...partial });

  const setMode = (mode: Base64Mode) => {
    if (mode === input.mode) return;
    patch({ mode });
  };

  const inputLabel =
    input.mode === 'encode'
      ? 'Enter text to encode'
      : 'Enter Base64 to decode';
  const placeholder =
    input.mode === 'encode'
      ? 'Enter your text here...'
      : 'Paste a Base64 string...';
  const resultLabel =
    input.mode === 'encode'
      ? 'Base64 encoded output'
      : 'Decoded text';

  const handleCopy = async () => {
    if (!result?.output) return;
    try {
      await navigator.clipboard.writeText(result.output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>What do you want to do?</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="b64-mode"
              checked={input.mode === 'encode'}
              onChange={() => setMode('encode')}
              className="accent-primary"
            />
            Encode (text → Base64)
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="b64-mode"
              checked={input.mode === 'decode'}
              onChange={() => setMode('decode')}
              className="accent-primary"
            />
            Decode (Base64 → text)
          </label>
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="b64-input">
          {inputLabel}
        </label>
        <textarea
          id="b64-input"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder={placeholder}
          spellCheck={input.mode === 'encode'}
          autoComplete="off"
        />
        <FieldError message={errors.text} />
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="b64-out">
            {resultLabel}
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
          id="b64-out"
          className={readonlyClass}
          value={result?.output ?? ''}
          readOnly
          placeholder="Result appears here…"
          aria-live="polite"
        />
      </div>
    </div>
  );
}
