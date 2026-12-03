'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCopyAll, formatResultSummary } from './calculation';
import { UnderlineTextForm } from './UnderlineTextForm';
import { UnderlineTextResults } from './UnderlineTextResults';
import {
  createBlankInput,
  createEmptyInput,
  type UnderlineFieldErrors,
  type UnderlineStyle,
  type UnderlineTextInput,
  type UnderlineTextResult,
} from './types';
import { evaluateUnderlineText } from './validation';

function inputsEqual(a: UnderlineTextInput, b: UnderlineTextInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function UnderlineTextGenerator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateUnderlineText(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<UnderlineFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<UnderlineTextResult | null>(
    () => initialEval.result
  );
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [copyError, setCopyError] = React.useState<string | null>(null);

  const commit = (next: UnderlineTextInput) => {
    const evaluation = evaluateUnderlineText(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
    setCopyError(null);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateUnderlineText(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
    setCopyError(null);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    const evaluation = evaluateUnderlineText(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
    setCopyError(null);
  };

  const markCopied = (id: string) => {
    setCopiedId(id);
    setCopyError(null);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopy = async (id: UnderlineStyle | 'all', value: string) => {
    if (!value) return;
    if (await copyTextToClipboard(value)) {
      markCopied(id);
    } else {
      setCopyError(
        'Clipboard copy failed. Select the output text and copy manually.'
      );
    }
  };

  const handleCopyAll = async () => {
    if (!result || result.variants.length === 0) return;
    const payload = formatCopyAll(result.variants);
    if (await copyTextToClipboard(payload)) {
      markCopied('all');
    } else {
      setCopyError(
        'Clipboard copy failed. Select the output text and copy manually.'
      );
    }
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null && !result.truncatedRejected && result.variants.length > 0
      ? formatResultSummary(
          result,
          typeof window !== 'undefined'
            ? window.location.href
            : `/tools/${metadata.slug}`
        )
      : '';

  return (
    <section
      aria-label={`${metadata.title} tool panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Underline Text Generator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Unicode underline · copy &amp; paste
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <UnderlineTextForm input={input} errors={errors} onChange={commit} />
        {copyError ? (
          <p className="text-xs text-destructive" role="alert">
            {copyError}
          </p>
        ) : null}
        <UnderlineTextResults
          result={result}
          copiedId={copiedId}
          onCopy={(id, value) => void handleCopy(id, value)}
          onCopyAll={() => void handleCopyAll()}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : `/tools/${metadata.slug}`
          }
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !input.text}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
