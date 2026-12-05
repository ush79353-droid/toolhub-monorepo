'use client';

import * as React from 'react';
import {
  GUIDANCE_NOTE,
  type AsciiBase,
  type AsciiFieldErrors,
  type AsciiInput,
  type AsciiMode,
  type AsciiResult,
  type AsciiSeparator,
  type CharsetMode,
  type HexCase,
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
const th =
  'border-b border-border bg-muted/40 px-2 py-1.5 text-left text-xs font-semibold text-accent';
const td =
  'border-b border-border/70 px-2 py-1.5 font-mono text-xs tabular-nums text-muted-foreground';

interface Props {
  input: AsciiInput;
  errors: AsciiFieldErrors;
  result: AsciiResult | null;
  onChange: (next: AsciiInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AsciiForm({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState<'out' | 'table' | 'all' | null>(
    null
  );
  const patch = (partial: Partial<AsciiInput>) =>
    onChange({ ...input, ...partial });

  const setMode = (mode: AsciiMode) => {
    if (mode === input.mode) return;
    patch({ mode });
  };

  const inputLabel =
    input.mode === 'encode'
      ? 'Enter text to encode'
      : 'Enter ASCII values to decode';
  const placeholder =
    input.mode === 'encode'
      ? 'Enter your text here...'
      : 'Enter ASCII values separated by spaces or commas...';
  const resultLabel =
    input.mode === 'encode' ? 'Converted result' : 'Decoded text';
  const resultValue =
    input.mode === 'encode'
      ? (result?.output ?? '')
      : (result?.decodedText ?? '');

  const copyText = async (
    text: string,
    kind: 'out' | 'table' | 'all'
  ) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>Conversion mode</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="ascii-mode"
              checked={input.mode === 'encode'}
              onChange={() => setMode('encode')}
              className="accent-primary"
            />
            Encode (text → ASCII)
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="ascii-mode"
              checked={input.mode === 'decode'}
              onChange={() => setMode('decode')}
              className="accent-primary"
            />
            Decode (ASCII → text)
          </label>
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="ascii-input">
          {inputLabel}
        </label>
        <textarea
          id="ascii-input"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder={placeholder}
          spellCheck={input.mode === 'encode'}
          autoComplete="off"
        />
        <FieldError message={errors.text} />
      </div>

      <div className={sectionClass}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ascii-base">
              {input.mode === 'encode' ? 'Output format' : 'Input base'}
            </label>
            <select
              id="ascii-base"
              className={selectClass}
              value={input.base}
              onChange={(e) =>
                patch({ base: e.target.value as AsciiBase })
              }
            >
              <option value="decimal">Decimal</option>
              <option value="binary">Binary</option>
              <option value="octal">Octal</option>
              <option value="hex">Hexadecimal</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="ascii-sep">
              Separator
            </label>
            <select
              id="ascii-sep"
              className={selectClass}
              value={input.separator}
              onChange={(e) =>
                patch({ separator: e.target.value as AsciiSeparator })
              }
            >
              <option value="space">Space</option>
              <option value="comma">Comma</option>
              <option value="newline">New line</option>
              <option value="none">None</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="ascii-charset">
              Character set
            </label>
            <select
              id="ascii-charset"
              className={selectClass}
              value={input.charset}
              onChange={(e) =>
                patch({ charset: e.target.value as CharsetMode })
              }
            >
              <option value="ascii">Standard ASCII (0–127)</option>
              <option value="extended">Extended bytes (0–255)</option>
            </select>
          </div>
          {input.base === 'hex' ? (
            <div className="space-y-2">
              <label className={labelClass} htmlFor="ascii-hexcase">
                Hexadecimal case
              </label>
              <select
                id="ascii-hexcase"
                className={selectClass}
                value={input.hexCase}
                onChange={(e) =>
                  patch({ hexCase: e.target.value as HexCase })
                }
              >
                <option value="upper">Uppercase</option>
                <option value="lower">Lowercase</option>
              </select>
              <label className="flex items-center gap-2 text-sm text-accent">
                <input
                  type="checkbox"
                  checked={input.hexPrefix}
                  onChange={(e) => patch({ hexPrefix: e.target.checked })}
                />
                0x prefix
              </label>
            </div>
          ) : null}
        </div>
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <label className={labelClass} htmlFor="ascii-out">
            {resultLabel}
          </label>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => void copyText(resultValue, 'out')}
              disabled={!resultValue}
              className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
            >
              {copied === 'out' ? 'Copied' : 'Copy result'}
            </button>
            {result?.rows.length ? (
              <>
                <button
                  type="button"
                  onClick={() => void copyText(result.tableTsv, 'table')}
                  className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent"
                >
                  {copied === 'table' ? 'Copied' : 'Copy table'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    void copyText(
                      [
                        result.summaryText,
                        '',
                        result.tableTsv,
                      ].join('\n'),
                      'all'
                    )
                  }
                  className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent"
                >
                  {copied === 'all' ? 'Copied' : 'Copy all'}
                </button>
              </>
            ) : null}
          </div>
        </div>
        <textarea
          id="ascii-out"
          className={readonlyClass}
          value={resultValue}
          readOnly
          placeholder="Result appears here…"
          aria-live="polite"
        />
        {input.mode === 'decode' && result?.output ? (
          <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
            Normalized ({result.base}): {result.output}
          </p>
        ) : null}
      </div>

      {result && result.rows.length > 0 ? (
        <div className={sectionClass}>
          <p className={labelClass}>Character-by-character</p>
          <div className="mt-1 max-h-64 overflow-auto rounded-lg border border-border">
            <table className="w-full min-w-[28rem] border-collapse text-left">
              <thead>
                <tr>
                  <th className={th}>Character</th>
                  <th className={th}>Decimal</th>
                  <th className={th}>Binary</th>
                  <th className={th}>Octal</th>
                  <th className={th}>Hex</th>
                </tr>
              </thead>
              <tbody>
                {result.rows.map((row, i) => (
                  <tr
                    key={`${i}-${row.decimal}`}
                    className={i % 2 ? 'bg-muted/20' : 'bg-white'}
                  >
                    <td className={td}>{row.display}</td>
                    <td className={td}>{row.decimal}</td>
                    <td className={td}>{row.binary}</td>
                    <td className={td}>{row.octal}</td>
                    <td className={td}>{row.hex}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}
