'use client';

import * as React from 'react';
import {
  ENCODING_OPTIONS,
  GUIDANCE_NOTE,
  SEPARATOR_OPTIONS,
  type ConvertDirection,
  type EncodingMethod,
  type LettersToNumbersInput,
  type LettersToNumbersResult,
  type LtnFieldErrors,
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
  input: LettersToNumbersInput;
  errors: LtnFieldErrors;
  result: LettersToNumbersResult | null;
  onChange: (next: LettersToNumbersInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function LettersToNumbersForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<LettersToNumbersInput>) =>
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

  const methodLabel =
    ENCODING_OPTIONS.find((o) => o.value === input.method)?.label ??
    input.method;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ltn-text">
          Enter the text you&apos;d like to encode
        </label>
        <textarea
          id="ltn-text"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="Enter letters, words, or a sentence..."
          spellCheck={false}
        />
        <FieldError message={errors.text} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ltn-method">
          Encoding method
        </label>
        <select
          id="ltn-method"
          className={selectClass}
          value={input.method}
          onChange={(e) =>
            patch({ method: e.target.value as EncodingMethod })
          }
        >
          {ENCODING_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Convert</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="ltn-dir"
              checked={input.direction === 'letters-to-numbers'}
              onChange={() =>
                patch({
                  direction: 'letters-to-numbers' as ConvertDirection,
                })
              }
              className="accent-primary"
            />
            Letters to Numbers
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="ltn-dir"
              checked={input.direction === 'numbers-to-letters'}
              onChange={() =>
                patch({
                  direction: 'numbers-to-letters' as ConvertDirection,
                })
              }
              className="accent-primary"
            />
            Numbers to Letters
          </label>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="ltn-sep">
            Number separator
          </label>
          <select
            id="ltn-sep"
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
        <div className={sectionClass}>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.preserveSpaces}
              onChange={(e) =>
                patch({ preserveSpaces: e.target.checked })
              }
              className="accent-primary"
            />
            Preserve spaces between words
          </label>
        </div>
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <p className={labelClass}>Converted output</p>
          <button
            type="button"
            onClick={() => void handleCopy()}
            disabled={!result?.output}
            className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        {result ? (
          <div className="mb-2 space-y-1 text-xs text-muted-foreground">
            <p>
              Method: <span className="text-accent">{methodLabel}</span>
            </p>
            <p>
              Direction:{' '}
              <span className="text-accent">
                {input.direction === 'letters-to-numbers'
                  ? 'Letters → Numbers'
                  : 'Numbers → Letters'}
              </span>
            </p>
          </div>
        ) : null}
        <textarea
          className={readonlyClass}
          value={result?.output ?? ''}
          readOnly
          placeholder="--"
          aria-live="polite"
        />
        {result?.note ? (
          <p className="mt-2 text-xs text-amber-800">{result.note}</p>
        ) : null}
      </div>
    </div>
  );
}
