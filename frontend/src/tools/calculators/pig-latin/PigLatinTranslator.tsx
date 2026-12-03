'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatResultSummary } from './calculation';
import { PigLatinForm } from './PigLatinForm';
import { PigLatinResults } from './PigLatinResults';
import {
  createBlankInput,
  createEmptyInput,
  type PigLatinFieldErrors,
  type PigLatinInput,
  type PigLatinResult,
} from './types';
import { evaluatePigLatin } from './validation';

function inputsEqual(a: PigLatinInput, b: PigLatinInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function downloadTxt(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function PigLatinTranslator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluatePigLatin(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<PigLatinFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<PigLatinResult | null>(
    () => initialEval.result
  );
  const [copied, setCopied] = React.useState(false);

  const runEval = (next: PigLatinInput) => {
    const evaluation = evaluatePigLatin(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const commit = (next: PigLatinInput) => {
    setInput(next);
    if (next.liveTranslation) {
      runEval(next);
    }
  };

  const handleTranslate = () => {
    runEval(input);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    runEval(fresh);
    setCopied(false);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(evaluatePigLatin(blank).result);
    setCopied(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null && result.originalText.length > 0
      ? formatResultSummary(
          result,
          typeof window !== 'undefined'
            ? window.location.href
            : `/tools/${metadata.slug}`
        )
      : '';

  const handleCopy = async () => {
    if (!result || result.originalText.length === 0) return;
    if (await copyTextToClipboard(result.translatedText)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      aria-label={`${metadata.title} translator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Pig Latin Translator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            English → Pig Latin · live text play
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PigLatinForm
          input={input}
          errors={errors}
          onChange={commit}
          onTranslate={handleTranslate}
        />
        <PigLatinResults
          result={result}
          copied={copied}
          onCopy={() => void handleCopy()}
          onDownload={() => {
            if (result && result.originalText.length > 0) {
              downloadTxt(
                'pig-latin-translation.txt',
                result.translatedText
              );
            }
          }}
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
          clearDisabled={!dirty && input.text.length === 0}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
