'use client';

import * as React from 'react';
import {
  CASE_OPTIONS,
  ENCODING_OPTIONS,
  GUIDANCE_NOTE,
  SEPARATOR_OPTIONS,
  methodUsesLetterCase,
  methodUsesSeparator,
  type LetterCase,
  type NtlEncodingMethod,
  type NumbersToLettersInput,
  type NumbersToLettersResult,
  type NtlFieldErrors,
  type OutputSeparator,
} from './types';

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
  input: NumbersToLettersInput;
  errors: NtlFieldErrors;
  result: NumbersToLettersResult | null;
  onChange: (next: NumbersToLettersInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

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

export function NumbersToLettersForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<NumbersToLettersInput>) =>
    onChange({ ...input, ...partial });

  const handleCopy = async () => {
    if (!result?.output) return;
    const ok = await copyExact(result.output);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 1500);
  };

  const showCase = methodUsesLetterCase(input.method);
  const showSep = methodUsesSeparator(input.method);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ntl-in">
          Enter numbers (separated by spaces or commas)
        </label>
        <textarea
          id="ntl-in"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="Enter numbers here..."
          spellCheck={false}
        />
        <FieldError message={errors.text} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ntl-method">
          Encoding method
        </label>
        <select
          id="ntl-method"
          className={selectClass}
          value={input.method}
          onChange={(e) => {
            const method = e.target.value as NtlEncodingMethod;
            const next: Partial<NumbersToLettersInput> = { method };
            if (
              method === 'ascii' ||
              method === 'hex-ascii' ||
              method === 'binary-ascii'
            ) {
              next.letterCase = 'as-is';
            } else if (method === 'periodic') {
              next.letterCase = 'as-is';
              next.separator = 'space';
            } else if (input.letterCase === 'as-is') {
              next.letterCase = 'upper';
            }
            patch(next);
          }}
        >
          {ENCODING_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {(showCase || showSep) && (
        <div className={`${sectionClass} grid gap-3 sm:grid-cols-2`}>
          {showCase ? (
            <div>
              <label className={labelClass} htmlFor="ntl-case">
                Letter case
              </label>
              <select
                id="ntl-case"
                className={selectClass}
                value={input.letterCase}
                onChange={(e) =>
                  patch({ letterCase: e.target.value as LetterCase })
                }
              >
                {CASE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
          {showSep ? (
            <div>
              <label className={labelClass} htmlFor="ntl-sep">
                Output separator
              </label>
              <select
                id="ntl-sep"
                className={selectClass}
                value={input.separator}
                onChange={(e) =>
                  patch({ separator: e.target.value as OutputSeparator })
                }
              >
                {SEPARATOR_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
        </div>
      )}

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="ntl-out">
            Converted text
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
          id="ntl-out"
          className={readonlyClass}
          value={result?.output ?? ''}
          readOnly
          placeholder="Converted letters appear here…"
          aria-live="polite"
        />
        {result?.note ? (
          <p className="mt-2 text-xs text-muted-foreground">{result.note}</p>
        ) : null}
      </div>
    </div>
  );
}
