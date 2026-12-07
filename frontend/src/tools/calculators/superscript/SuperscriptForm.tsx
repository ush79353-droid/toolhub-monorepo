'use client';

import * as React from 'react';
import {
  COMPATIBILITY_NOTICE,
  GUIDANCE_NOTE,
  type SupFieldErrors,
  type SuperscriptGeneratorInput,
  type SuperscriptGeneratorResult,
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
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-950';

interface Props {
  input: SuperscriptGeneratorInput;
  errors: SupFieldErrors;
  result: SuperscriptGeneratorResult | null;
  onChange: (next: SuperscriptGeneratorInput) => void;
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
  value,
  placeholder,
}: {
  id: string;
  label: string;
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
        <label className={labelClass} htmlFor={id}>
          {label}
        </label>
        <button
          type="button"
          onClick={() => void handleCopy()}
          disabled={!value}
          className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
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

export function SuperscriptForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<SuperscriptGeneratorInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Superscript generator
        </h3>
        <p className="mb-2 text-xs text-muted-foreground">
          Enter your text to convert to superscript!
        </p>
        <label className={labelClass} htmlFor="sup-in">
          Enter text to convert
        </label>
        <textarea
          id="sup-in"
          className={textareaClass}
          value={input.superscriptText}
          onChange={(e) => patch({ superscriptText: e.target.value })}
          placeholder="Type or paste your text here..."
          spellCheck
          autoComplete="off"
        />
      </div>

      <p className={noticeClass} role="note">
        {COMPATIBILITY_NOTICE}
      </p>

      <OutputBlock
        id="sup-out"
        label="Superscript result"
        value={result?.superscript ?? ''}
        placeholder="Superscript text appears here…"
      />

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          aria-expanded={input.subscriptOpen}
          onClick={() => patch({ subscriptOpen: !input.subscriptOpen })}
        >
          <span>Subscript generator</span>
          <span className="text-xs font-normal text-muted-foreground">
            {input.subscriptOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.subscriptOpen ? (
          <div className="mt-3 space-y-3">
            <p className={noticeClass} role="note">
              {COMPATIBILITY_NOTICE}
            </p>
            <label className={labelClass} htmlFor="sub-in">
              Enter text to convert
            </label>
            <textarea
              id="sub-in"
              className={textareaClass}
              value={input.subscriptText}
              onChange={(e) => patch({ subscriptText: e.target.value })}
              placeholder="Type or paste your text here..."
              spellCheck
              autoComplete="off"
            />
            <OutputBlock
              id="sub-out"
              label="Subscript result"
              value={result?.subscript ?? ''}
              placeholder="Subscript text appears here…"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
