'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatResultSummary } from './calculation';
import { SpeakingTimeForm } from './SpeakingTimeForm';
import { SpeakingTimeResults } from './SpeakingTimeResults';
import {
  createBlankInput,
  createEmptyInput,
  type SpeakingTimeFieldErrors,
  type SpeakingTimeInput,
  type SpeakingTimeResult,
} from './types';
import { evaluateSpeakingTime } from './validation';

function inputsEqual(a: SpeakingTimeInput, b: SpeakingTimeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function SpeakingTimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateSpeakingTime(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<SpeakingTimeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<SpeakingTimeResult | null>(
    () => initialEval.result
  );
  const [wpmWarning, setWpmWarning] = React.useState<string | undefined>(
    initialEval.wpmWarning
  );
  const [shared, setShared] = React.useState(false);

  const commit = (next: SpeakingTimeInput) => {
    const evaluation = evaluateSpeakingTime(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setWpmWarning(evaluation.wpmWarning);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateSpeakingTime(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setWpmWarning(evaluation.wpmWarning);
    setShared(false);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setWpmWarning(undefined);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const summary = shareable
    ? formatResultSummary(
        result,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug
      )
    : '';

  const handleCopyText = async () => {
    if (!input.speechText) return;
    await copyTextToClipboard(input.speechText);
  };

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
            Speaking Time Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Words · WPM · planner · paste script
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SpeakingTimeForm
          input={input}
          errors={errors}
          wpmWarning={wpmWarning}
          onChange={commit}
        />
        <SpeakingTimeResults
          result={result}
          onCopyText={
            input.mode === 'text' && input.speechText
              ? () => void handleCopyText()
              : undefined
          }
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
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
