'use client';

import * as React from 'react';
import {
  ENCODING_OPTIONS,
  GUIDANCE_NOTE,
  type HexEncoding,
  type HexToTextInput,
  type HexToTextResult,
  type HttFieldErrors,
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
  input: HexToTextInput;
  errors: HttFieldErrors;
  result: HexToTextResult | null;
  onChange: (next: HexToTextInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HexToTextForm({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<HexToTextInput>) =>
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
        <label className={labelClass} htmlFor="htt-hex">
          Hex code
          <span
            className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-border text-[10px] font-semibold text-muted-foreground"
            title="Each hexadecimal byte uses two hex digits (0–9, A–F). Spaces and 0x prefixes are optional."
            aria-label="Each hexadecimal byte uses two hex digits (0–9, A–F). Spaces and 0x prefixes are optional."
          >
            i
          </span>
        </label>
        <textarea
          id="htt-hex"
          className={textareaClass}
          value={input.hex}
          onChange={(e) => patch({ hex: e.target.value })}
          placeholder="Enter hexadecimal code..."
          spellCheck={false}
          autoComplete="off"
        />
        <FieldError message={errors.hex} />
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="htt-out">
            Text conversion:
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
          id="htt-out"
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

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="htt-enc">
          Character encoding
        </label>
        <select
          id="htt-enc"
          className={selectClass}
          value={input.encoding}
          onChange={(e) =>
            patch({ encoding: e.target.value as HexEncoding })
          }
        >
          {ENCODING_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
