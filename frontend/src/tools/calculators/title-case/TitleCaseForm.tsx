'use client';

import * as React from 'react';
import {
  CASE_TYPE_OPTIONS,
  GUIDANCE_NOTE,
  TITLE_STYLE_OPTIONS,
  type CaseType,
  type TcFieldErrors,
  type TitleCaseInput,
  type TitleCaseResult,
  type TitleStyle,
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
  'min-h-[7.5rem] w-full resize-y rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: TitleCaseInput;
  errors: TcFieldErrors;
  result: TitleCaseResult | null;
  onChange: (next: TitleCaseInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function TitleCaseForm({ input, errors, result, onChange }: Props) {
  const [copied, setCopied] = React.useState(false);
  const patch = (partial: Partial<TitleCaseInput>) =>
    onChange({ ...input, ...partial });

  const handleCopy = async () => {
    if (!result?.output) return;
    const ok = await copyExact(result.output);
    setCopied(ok);
    if (ok) window.setTimeout(() => setCopied(false), 1500);
  };

  const styleDisabled = input.caseType !== 'title';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tc-text">
          Enter your text
        </label>
        <textarea
          id="tc-text"
          className={textareaClass}
          value={input.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="Type or paste your text here..."
          spellCheck
          autoComplete="off"
        />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tc-style">
          Title case style
        </label>
        <select
          id="tc-style"
          className={selectClass}
          value={input.titleStyle}
          disabled={styleDisabled}
          onChange={(e) =>
            patch({ titleStyle: e.target.value as TitleStyle })
          }
        >
          {TITLE_STYLE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {styleDisabled ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Style guides apply only when Case type is Title case.
          </p>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Applies approximate editorial rules for minor words, subtitles, and
            hyphenated compounds.
          </p>
        )}
      </div>

      <div className={sectionClass}>
        <p className="mb-2 text-[13px] font-medium text-accent">Case type</p>
        <div
          className="space-y-2.5"
          role="radiogroup"
          aria-label="Case type"
        >
          {CASE_TYPE_OPTIONS.map((opt) => {
            const active = input.caseType === opt.value;
            return (
              <label
                key={opt.value}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="tc-case-type"
                  value={opt.value}
                  checked={active}
                  onChange={() =>
                    patch({ caseType: opt.value as CaseType })
                  }
                  className="h-4 w-4 accent-primary"
                />
                <span className={active ? 'font-medium' : 'font-normal'}>
                  {opt.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className={outClass}>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label className={labelClass} htmlFor="tc-out">
            Converted result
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
          id="tc-out"
          className={readonlyClass}
          value={result?.output ?? ''}
          readOnly
          placeholder="Converted text appears here…"
          aria-live="polite"
        />
        {result ? (
          <p className="mt-2 text-[11px] text-muted-foreground">
            {result.caseTypeLabel}
            {input.caseType === 'title'
              ? ` · ${result.titleStyleLabel}`
              : ''}
            {' · '}
            {result.wordCount} word{result.wordCount === 1 ? '' : 's'}
            {' · '}
            {result.charCount} character{result.charCount === 1 ? '' : 's'}
          </p>
        ) : null}
      </div>
    </div>
  );
}
