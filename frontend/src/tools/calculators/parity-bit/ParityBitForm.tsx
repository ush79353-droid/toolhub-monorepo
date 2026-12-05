'use client';

import * as React from 'react';
import {
  GUIDANCE_NOTE,
  type ParityBitInput,
  type ParityBitResult,
  type ParityMode,
  type ParityType,
  type PbFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const textareaClass =
  'min-h-[5.5rem] w-full resize-y rounded-lg border border-border bg-white px-3 py-2 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm text-primary outline-none';

interface Props {
  input: ParityBitInput;
  errors: PbFieldErrors;
  result: ParityBitResult | null;
  onChange: (next: ParityBitInput) => void;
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

export function ParityBitForm({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<ParityBitInput>) =>
    onChange({ ...input, ...partial });

  const handleCopyMessage = async () => {
    const text = result?.protectedMessage;
    if (!text) return;
    const ok = await copyExact(text);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>Mode</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="pb-mode"
              checked={input.mode === 'generate'}
              onChange={() => patch({ mode: 'generate' as ParityMode })}
            />
            Generate parity
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="pb-mode"
              checked={input.mode === 'verify'}
              onChange={() => patch({ mode: 'verify' as ParityMode })}
            />
            Verify message
          </label>
        </div>
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Parity type</p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="pb-parity"
              checked={input.parity === 'even'}
              onChange={() => patch({ parity: 'even' as ParityType })}
            />
            Even parity
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="pb-parity"
              checked={input.parity === 'odd'}
              onChange={() => patch({ parity: 'odd' as ParityType })}
            />
            Odd parity
          </label>
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="pb-bin">
          {input.mode === 'generate'
            ? 'Binary data'
            : 'Parity-protected message'}
        </label>
        <textarea
          id="pb-bin"
          className={textareaClass}
          value={input.binary}
          onChange={(e) => patch({ binary: e.target.value })}
          placeholder={
            input.mode === 'generate'
              ? 'Enter binary data (e.g. 1011001)'
              : 'Enter received message (e.g. 10110010)'
          }
          spellCheck={false}
        />
        <FieldError message={errors.binary} />
      </div>

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Results</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className={labelClass}>Number of 1 bits</p>
            <input
              type="text"
              readOnly
              className={resultInputClass}
              value={result != null ? String(result.onesCount) : ''}
              placeholder="—"
            />
          </div>
          <div>
            <p className={labelClass}>
              {input.mode === 'generate' ? 'Parity bit' : 'Trailing bit'}
            </p>
            <input
              type="text"
              readOnly
              className={resultInputClass}
              value={result?.parityBit ?? ''}
              placeholder="—"
              aria-live="polite"
            />
          </div>
        </div>

        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className={labelClass}>
              {input.mode === 'generate'
                ? 'Parity-protected message'
                : 'Checked message'}
            </p>
            <button
              type="button"
              onClick={() => void handleCopyMessage()}
              disabled={!result?.protectedMessage}
              className="rounded-md border border-border bg-white px-2.5 py-1 text-xs font-medium text-accent disabled:opacity-40"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <input
            type="text"
            readOnly
            className={resultInputClass}
            value={result?.protectedMessage ?? ''}
            placeholder="—"
          />
        </div>

        {result ? (
          <div className="mt-3 space-y-2 text-xs text-muted-foreground">
            {result.onesWithParity != null && input.mode === 'generate' ? (
              <p>
                Ones after parity: <strong className="text-accent">{result.onesWithParity}</strong>
              </p>
            ) : null}
            <p>
              <span className="font-medium text-accent">Verification:</span>{' '}
              {result.verifyStatus}
            </p>
            <pre className="whitespace-pre-wrap rounded-lg border border-border bg-white/70 px-3 py-2 font-sans text-[12px] leading-relaxed text-accent">
              {result.explanation}
            </pre>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid binary digits to calculate parity.
          </p>
        )}
      </div>
    </div>
  );
}
