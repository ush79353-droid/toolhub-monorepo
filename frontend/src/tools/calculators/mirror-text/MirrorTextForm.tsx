'use client';

import * as React from 'react';
import {
  GUIDANCE_NOTE,
  MODE_OPTIONS,
  type MirrorMode,
  type MirrorTextInput,
  type MirrorTextResult,
  type MtFieldErrors,
} from './types';

/** Exact clipboard copy — shared helper trims, which must not alter mirror output. */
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
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const readonlyClass =
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-muted/30 px-3 py-2 font-mono text-sm text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: MirrorTextInput;
  errors: MtFieldErrors;
  result: MirrorTextResult | null;
  onChange: (next: MirrorTextInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function MirrorTextForm({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<MirrorTextInput>) =>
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
        <label className={labelClass} htmlFor="mt-in">
          Type in text to mirror it
        </label>
        <textarea
          id="mt-in"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="Enter text you want to mirror..."
          spellCheck={false}
          dir="auto"
        />
        <FieldError message={errors.text} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="mt-mode">
          Transformation mode
        </label>
        <select
          id="mt-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) =>
            patch({ mode: e.target.value as MirrorMode })
          }
        >
          {MODE_OPTIONS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="mt-out">
            Mirrored Text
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
          id="mt-out"
          className={readonlyClass}
          value={result?.output ?? ''}
          readOnly
          placeholder="Mirrored output appears here…"
          aria-live="polite"
          dir="auto"
        />
        {result ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Input {result.inputGraphemes} graphemes · Output{' '}
            {result.outputGraphemes} graphemes · {result.wordCount} word
            {result.wordCount === 1 ? '' : 's'}
            {result.unsupportedMapped > 0
              ? ` · ${result.unsupportedMapped} unmapped letter(s) kept`
              : ''}
          </p>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter text to see character and word counts.
          </p>
        )}
      </div>
    </div>
  );
}
