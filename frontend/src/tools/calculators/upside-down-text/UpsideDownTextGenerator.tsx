'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatResultSummary, formatShareText } from './calculation';
import { UpsideDownTextForm } from './UpsideDownTextForm';
import { UpsideDownTextResults } from './UpsideDownTextResults';
import {
  createBlankInput,
  createEmptyInput,
  type UpsideDownFieldErrors,
  type UpsideDownTextInput,
  type UpsideDownTextResult,
} from './types';
import { evaluateUpsideDownText } from './validation';

function inputsEqual(a: UpsideDownTextInput, b: UpsideDownTextInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function UpsideDownTextGenerator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateUpsideDownText(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<UpsideDownFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<UpsideDownTextResult | null>(
    () => initialEval.result
  );
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [copyError, setCopyError] = React.useState<string | null>(null);

  const commit = (next: UpsideDownTextInput) => {
    const evaluation = evaluateUpsideDownText(next);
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
    const evaluation = evaluateUpsideDownText(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
    setCopyError(null);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    const evaluation = evaluateUpsideDownText(blank);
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

  const handleCopyResult = async () => {
    if (!result?.transformedText) return;
    if (await copyTextToClipboard(result.transformedText)) {
      markCopied('result');
    } else {
      setCopyError(
        'Clipboard copy failed. Select the output text and copy manually.'
      );
    }
  };

  const handleCopyBoth = async () => {
    if (!result?.transformedText) return;
    if (await copyTextToClipboard(formatShareText(result))) {
      markCopied('both');
    } else {
      setCopyError(
        'Clipboard copy failed. Select the output text and copy manually.'
      );
    }
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null && !result.truncatedRejected && result.transformedText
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
            Upside-Down Text Generator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Flip · reverse · copy &amp; paste
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <UpsideDownTextForm input={input} errors={errors} onChange={commit} />
        {copyError ? (
          <p className="text-xs text-destructive" role="alert">
            {copyError}
          </p>
        ) : null}
        <UpsideDownTextResults
          result={result}
          copiedId={copiedId}
          onCopyResult={() => void handleCopyResult()}
          onCopyBoth={() => void handleCopyBoth()}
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
