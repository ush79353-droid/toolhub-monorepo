'use client';

import * as React from 'react';
import {
  GUIDANCE_NOTE,
  type CipherMode,
  type VigFieldErrors,
  type VigenereInput,
  type VigenereResult,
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
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const textareaClass =
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const readonlyClass =
  'min-h-[7.5rem] w-full resize-y whitespace-pre-wrap break-words rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: VigenereInput;
  errors: VigFieldErrors;
  result: VigenereResult | null;
  onChange: (next: VigenereInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function VigenereForm({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<VigenereInput>) =>
    onChange({ ...input, ...partial });

  const handleCopy = async () => {
    if (!result?.output) return;
    const ok = await copyExact(result.output);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="vig-text">
          Input text
        </label>
        <textarea
          id="vig-text"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="Enter your message here..."
          spellCheck={false}
          autoComplete="off"
          aria-invalid={Boolean(errors.text)}
        />
        <FieldError message={errors.text} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="vig-key">
          Key
        </label>
        <input
          id="vig-key"
          className={inputClass}
          value={input.key}
          onChange={(e) => patch({ key: e.target.value })}
          placeholder="Enter encryption key"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={Boolean(errors.key)}
        />
        <FieldError message={errors.key} />
      </div>

      <div className={sectionClass}>
        <p className="mb-2 text-[13px] font-medium text-accent">Mode</p>
        <div
          className="flex flex-col gap-2 sm:flex-row sm:gap-6"
          role="radiogroup"
          aria-label="Cipher mode"
        >
          {(
            [
              ['encode', 'Encode'],
              ['decode', 'Decode'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-accent"
            >
              <input
                type="radio"
                name="vig-mode"
                checked={input.mode === value}
                onChange={() => patch({ mode: value as CipherMode })}
                className="h-4 w-4 accent-primary"
              />
              <span
                className={
                  input.mode === value ? 'font-medium' : 'font-normal'
                }
              >
                {label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="vig-out">
            Result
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
          id="vig-out"
          className={readonlyClass}
          value={result?.output ?? ''}
          readOnly
          placeholder="Encoded or decoded text appears here…"
          aria-live="polite"
        />
        {result ? (
          <p className="mt-2 text-[11px] text-muted-foreground">
            Mode: {result.mode === 'encode' ? 'Encode' : 'Decode'} · Key:{' '}
            {result.keyNormalized} · {result.lettersTransformed} letter
            {result.lettersTransformed === 1 ? '' : 's'} transformed
          </p>
        ) : null}
      </div>
    </div>
  );
}
