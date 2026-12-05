'use client';

import * as React from 'react';
import {
  GUIDANCE_NOTE,
  STYLE_OPTIONS,
  type GfFieldErrors,
  type GothicFontInput,
  type GothicFontResult,
  type GothicStyle,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const textareaClass =
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const readonlyClass =
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const calloutClass =
  'rounded-xl border border-sky-200 bg-sky-50 px-3 py-2.5 text-xs leading-relaxed text-sky-950';

interface Props {
  input: GothicFontInput;
  errors: GfFieldErrors;
  result: GothicFontResult | null;
  onChange: (next: GothicFontInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function GothicFontForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<GothicFontInput>) =>
    onChange({ ...input, ...partial });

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

  const charCount = Array.from(input.text).length;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="gf-text">
            Enter text to convert
          </label>
          <span className="text-xs text-muted-foreground">
            {charCount} characters
          </span>
        </div>
        <textarea
          id="gf-text"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="Type or paste your text here..."
          spellCheck
          autoComplete="off"
        />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="gf-style">
          Gothic style
        </label>
        <select
          id="gf-style"
          className={selectClass}
          value={input.style}
          onChange={(e) =>
            patch({ style: e.target.value as GothicStyle })
          }
        >
          {STYLE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <p className="mt-1.5 text-xs text-muted-foreground">
          Styles use the same Mathematical Fraktur Unicode set (decorative
          naming only).
        </p>
      </div>

      <div className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.bold}
            onChange={(e) => patch({ bold: e.target.checked })}
            className="h-4 w-4 accent-primary"
          />
          <span className="font-medium">Bold</span>
        </label>
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="gf-out">
            Gothic text conversion
          </label>
          <button
            type="button"
            className="rounded-lg border border-border bg-white px-3 py-1.5 text-xs font-medium text-accent hover:bg-muted/40 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={handleCopy}
            disabled={!result?.output}
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <textarea
          id="gf-out"
          className={readonlyClass}
          readOnly
          value={result?.output ?? ''}
          placeholder="Converted Gothic Unicode text appears here…"
        />
      </div>

      <div className={calloutClass}>
        This generator uses Unicode characters that resemble Gothic and Old
        English lettering. Some characters may display differently depending on
        the device, browser, application, or platform.
      </div>
    </div>
  );
}
