'use client';

import * as React from 'react';
import {
  ENCODING_OPTIONS,
  GUIDANCE_NOTE,
  type BinaryEncoding,
  type BinaryToTextInput,
  type BinaryToTextResult,
  type BttFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const textareaClass =
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-white px-3 py-2 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const readonlyClass =
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-muted/30 px-3 py-2 font-mono text-sm text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: BinaryToTextInput;
  errors: BttFieldErrors;
  result: BinaryToTextResult | null;
  onChange: (next: BinaryToTextInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function BinaryToTextForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<BinaryToTextInput>) =>
    onChange({ ...input, ...partial });

  const handleCopy = async () => {
    if (!result?.text) return;
    try {
      await navigator.clipboard.writeText(result.text);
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
        <label className={labelClass} htmlFor="btt-bin">
          Binary code (8-bit bytes)
        </label>
        <textarea
          id="btt-bin"
          className={textareaClass}
          value={input.binary}
          onChange={(e) => patch({ binary: e.target.value })}
          placeholder="Enter binary code (e.g. 01001000 01101001)"
          spellCheck={false}
          autoComplete="off"
        />
        <FieldError message={errors.binary} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="btt-enc">
          Character encoding
        </label>
        <select
          id="btt-enc"
          className={selectClass}
          value={input.encoding}
          onChange={(e) =>
            patch({ encoding: e.target.value as BinaryEncoding })
          }
        >
          {ENCODING_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="btt-out">
            Text conversion
          </label>
          <button
            type="button"
            onClick={() => void handleCopy()}
            disabled={!result?.text}
            className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <textarea
          id="btt-out"
          className={readonlyClass}
          value={result?.text ?? ''}
          readOnly
          placeholder="--"
          aria-live="polite"
        />
        {result ? (
          <p className="mt-2 break-all font-mono text-[11px] text-muted-foreground">
            Decimal: {result.decimals.join(' ')}
          </p>
        ) : null}
      </div>
    </div>
  );
}
