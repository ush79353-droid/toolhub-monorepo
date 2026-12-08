'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import {
  ENCODING_OPTIONS,
  SEPARATOR_OPTIONS,
  type TextEncoding,
  type SeparatorPreset,
  type TextToHexFieldErrors,
  type TextToHexInput,
  type TextToHexResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const panelClass =
  'space-y-3 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const h2 = 'text-base font-semibold text-sky-800';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function TextToHexForm({
  input,
  errors,
  result,
  onChange,
}: {
  input: TextToHexInput;
  errors: TextToHexFieldErrors;
  result: TextToHexResult | null;
  onChange: (next: TextToHexInput) => void;
}) {
  const patch = (partial: Partial<TextToHexInput>) =>
    onChange({ ...input, ...partial });
  const encodingHint =
    ENCODING_OPTIONS.find((o) => o.id === input.encoding)?.hint ?? '';

  const [copied, setCopied] = React.useState(false);
  const [copyError, setCopyError] = React.useState<string | null>(null);

  async function handleCopy() {
    if (!result || result.empty || !result.hex) return;
    const ok = await copyTextToClipboard(result.hex);
    if (ok) {
      setCopied(true);
      setCopyError(null);
      window.setTimeout(() => setCopied(false), 1600);
    } else {
      setCopyError('Could not copy — select the hex text manually.');
    }
  }

  return (
    <div className="space-y-5">
      <section className="space-y-3">
        <h2 className={h2}>Enter the text you&apos;d like to encode</h2>
        <div className={panelClass}>
          <label className={labelClass} htmlFor="t2h-text">
            Text Input
          </label>
          <textarea
            id="t2h-text"
            className={`${inputClass} min-h-[9rem] font-sans`}
            placeholder="Enter or paste your text here..."
            value={input.text}
            spellCheck={false}
            onChange={(e) => patch({ text: e.target.value })}
          />
          <FieldError message={errors.text} />
          <p className="text-xs text-muted-foreground">
            {result
              ? `${result.characterCount} character${result.characterCount === 1 ? '' : 's'} · ${result.byteCount} byte${result.byteCount === 1 ? '' : 's'} · hex length ${result.hex.length}`
              : '0 characters · 0 bytes'}
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>Hex Conversion</h2>
        <div className={panelClass}>
          {result?.empty || !result?.hex ? (
            <p className="text-sm text-muted-foreground">
              Enter text above to see hexadecimal output. Spaces, line breaks,
              and punctuation are preserved exactly as typed.
            </p>
          ) : (
            <>
              <pre
                className="max-h-64 overflow-auto whitespace-pre-wrap break-all rounded-lg border border-border bg-white px-3 py-3 font-mono text-sm leading-relaxed text-accent"
                tabIndex={0}
              >
                {result.hex}
              </pre>
              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" onClick={handleCopy}>
                  {copied ? 'Copied' : 'Copy Hex'}
                </Button>
                {copyError ? (
                  <span className="text-xs text-destructive">{copyError}</span>
                ) : null}
              </div>
            </>
          )}
        </div>
      </section>

      <details className="rounded-xl border border-border bg-muted/35 p-4" open>
        <summary className="cursor-pointer text-base font-semibold text-sky-800">
          Character Encoding
        </summary>
        <div className="mt-3 space-y-2">
          <label className={labelClass} htmlFor="t2h-enc">
            Encoding
          </label>
          <select
            id="t2h-enc"
            className={selectClass}
            value={input.encoding}
            onChange={(e) =>
              patch({ encoding: e.target.value as TextEncoding })
            }
          >
            {ENCODING_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-muted-foreground">{encodingHint}</p>
          <p className="text-xs text-muted-foreground">
            No byte-order mark (BOM) is added for UTF-16 encodings.
          </p>
        </div>
      </details>

      <section className="space-y-3">
        <h2 className={h2}>Separator</h2>
        <div className={panelClass}>
          <label className={labelClass} htmlFor="t2h-sep">
            Byte separator
          </label>
          <select
            id="t2h-sep"
            className={selectClass}
            value={input.separator}
            onChange={(e) =>
              patch({ separator: e.target.value as SeparatorPreset })
            }
          >
            {SEPARATOR_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
          {input.separator === 'custom' ? (
            <div className="mt-3">
              <label className={labelClass} htmlFor="t2h-custom-sep">
                Custom separator
              </label>
              <input
                id="t2h-custom-sep"
                className={selectClass}
                value={input.customSeparator}
                maxLength={8}
                onChange={(e) => patch({ customSeparator: e.target.value })}
              />
              <FieldError message={errors.customSeparator} />
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
