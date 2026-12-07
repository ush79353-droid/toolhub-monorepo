'use client';

import * as React from 'react';
import {
  COMPATIBILITY_NOTICE,
  GUIDANCE_NOTE,
  type SkFieldErrors,
  type StrikethroughInput,
  type StrikethroughResult,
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
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const readonlyClass =
  'min-h-[4.5rem] w-full resize-y rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const noticeClass =
  'rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950';

interface Props {
  input: StrikethroughInput;
  errors: SkFieldErrors;
  result: StrikethroughResult | null;
  onChange: (next: StrikethroughInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function OutputBlock({
  id,
  label,
  hint,
  value,
  placeholder,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  placeholder: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    if (!value) return;
    const ok = await copyExact(value);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={outClass}>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <div>
          <label className={labelClass} htmlFor={id}>
            {label}
          </label>
          {hint ? (
            <p className="-mt-1 mb-1 text-[11px] text-muted-foreground">
              {hint}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => void handleCopy()}
          disabled={!value}
          className="shrink-0 rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <textarea
        id={id}
        className={readonlyClass}
        value={value}
        readOnly
        placeholder={placeholder}
        aria-live="polite"
      />
    </div>
  );
}

export function StrikethroughTextForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<StrikethroughInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sk-text">
          Type or paste your text
        </label>
        <textarea
          id="sk-text"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="Enter your text here..."
          spellCheck
          autoComplete="off"
        />
      </div>

      <OutputBlock
        id="sk-strike"
        label="Strikethrough"
        hint="U+0336 combining long stroke"
        value={result?.strikethrough ?? ''}
        placeholder="Strikethrough text appears here…"
      />
      <OutputBlock
        id="sk-short"
        label="Short stroke"
        hint="U+0335 combining short stroke"
        value={result?.shortStroke ?? ''}
        placeholder="Short-stroke strikethrough appears here…"
      />
      <OutputBlock
        id="sk-solidus"
        label="Solidus overlay"
        hint="U+0338 combining long solidus"
        value={result?.solidus ?? ''}
        placeholder="Solidus overlay text appears here…"
      />
      <OutputBlock
        id="sk-censor"
        label="Censored text (visual)"
        hint="First letter kept; not secure redaction"
        value={result?.censored ?? ''}
        placeholder="Censored visual mask appears here…"
      />

      <p className={noticeClass} role="note">
        {COMPATIBILITY_NOTICE}
      </p>
    </div>
  );
}
