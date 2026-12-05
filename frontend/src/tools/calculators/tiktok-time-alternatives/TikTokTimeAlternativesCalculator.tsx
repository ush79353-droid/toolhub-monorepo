'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { TikTokTimeAlternativesForm } from './TikTokTimeAlternativesForm';
import { TikTokTimeAlternativesResults } from './TikTokTimeAlternativesResults';
import {
  createBlankInput,
  createEmptyInput,
  type TikTokFieldErrors,
  type TikTokTimeInput,
  type TikTokTimeResult,
} from './types';
import { evaluateTikTokTimeAlternatives } from './validation';

function inputsEqual(a: TikTokTimeInput, b: TikTokTimeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TikTokTimeAlternativesCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateTikTokTimeAlternatives(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<TikTokFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<TikTokTimeResult | null>(
    () => initialEval.result
  );

  const commit = (next: TikTokTimeInput) => {
    const evaluation = evaluateTikTokTimeAlternatives(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateTikTokTimeAlternatives(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateTikTokTimeAlternatives(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            TikTok Time Alternatives
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Habit · language · activity · content
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TikTokTimeAlternativesForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <TikTokTimeAlternativesResults result={result} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
