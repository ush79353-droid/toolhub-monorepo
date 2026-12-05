'use client';

import * as React from 'react';
import {
  GUIDANCE_NOTE,
  type ScFieldErrors,
  type SentenceCaseInput,
  type SentenceCaseResult,
} from './types';

/** Exact clipboard copy — shared helpers that trim must not alter output. */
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
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: SentenceCaseInput;
  errors: ScFieldErrors;
  result: SentenceCaseResult | null;
  onChange: (next: SentenceCaseInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function SentenceCaseForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<SentenceCaseInput>) =>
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
        <label className={labelClass} htmlFor="sc-text">
          Enter text to convert
        </label>
        <textarea
          id="sc-text"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="Enter or paste your text here..."
          spellCheck
          autoComplete="off"
        />
      </div>

      <div className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.capitalizeEverySentence}
            onChange={(e) =>
              patch({ capitalizeEverySentence: e.target.checked })
            }
            className="h-4 w-4 accent-primary"
          />
          <span className="font-medium">Choose a different case type</span>
        </label>
        <p className="mt-2 text-xs text-muted-foreground">
          {input.capitalizeEverySentence
            ? 'Capitalizes the first letter of every detected sentence.'
            : 'Default: capitalize only the first letter of the whole text.'}
        </p>
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="sc-out">
            Sentence Case Result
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
          id="sc-out"
          className={readonlyClass}
          value={result?.output ?? ''}
          readOnly
          placeholder="Converted text appears here…"
          aria-live="polite"
        />
        {result ? (
          <p className="mt-2 text-[11px] text-muted-foreground">
            Mode: {result.modeLabel}
          </p>
        ) : null}
      </div>
    </div>
  );
}
