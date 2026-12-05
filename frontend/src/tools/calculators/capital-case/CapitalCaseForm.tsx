'use client';

import * as React from 'react';
import {
  CASE_STYLE_OPTIONS,
  GUIDANCE_NOTE,
  type CapitalCaseInput,
  type CapitalCaseResult,
  type CaseStyle,
  type CcFieldErrors,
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

interface Props {
  input: CapitalCaseInput;
  errors: CcFieldErrors;
  result: CapitalCaseResult | null;
  onChange: (next: CapitalCaseInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CapitalCaseForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<CapitalCaseInput>) =>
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

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="cc-text">
          Enter text to convert
        </label>
        <textarea
          id="cc-text"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="Type or paste your text here..."
          spellCheck
          autoComplete="off"
        />
      </div>

      <div className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.chooseDifferent}
            onChange={(e) =>
              patch({ chooseDifferent: e.target.checked })
            }
            className="h-4 w-4 accent-primary"
          />
          <span className="font-medium">Choose a different case type</span>
        </label>
        {input.chooseDifferent ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="cc-style">
              Case type
            </label>
            <select
              id="cc-style"
              className={selectClass}
              value={input.caseStyle}
              onChange={(e) =>
                patch({ caseStyle: e.target.value as CaseStyle })
              }
            >
              {CASE_STYLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="cc-out">
            Capital Case Result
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
          id="cc-out"
          className={readonlyClass}
          value={result?.output ?? ''}
          readOnly
          placeholder="Converted text appears here…"
          aria-live="polite"
        />
        {result ? (
          <p className="mt-2 text-[11px] text-muted-foreground">
            Style: {result.styleLabel}
          </p>
        ) : null}
      </div>
    </div>
  );
}
