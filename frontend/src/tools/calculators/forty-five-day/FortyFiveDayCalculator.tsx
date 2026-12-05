'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { FortyFiveDayForm } from './FortyFiveDayForm';
import {
  createBlankInput,
  createEmptyInput,
  type FortyFiveDayFieldErrors,
  type FortyFiveDayInput,
  type FortyFiveDayResult,
} from './types';
import { evaluateFortyFiveDay } from './validation';

function inputsEqual(a: FortyFiveDayInput, b: FortyFiveDayInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function FortyFiveDayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateFortyFiveDay(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<FortyFiveDayFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<FortyFiveDayResult | null>(
    () => initialEval.result
  );

  const commit = (next: FortyFiveDayInput) => {
    const evaluation = evaluateFortyFiveDay(next);
    let synced = next;
    if (evaluation.result) {
      if (evaluation.result.calculationMode === 'forward') {
        synced = { ...next, toDate: evaluation.result.endDate };
      } else if (evaluation.result.calculationMode === 'reverse') {
        synced = { ...next, fromDate: evaluation.result.startDate };
      }
    }
    setInput(synced);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateFortyFiveDay(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateFortyFiveDay(blank);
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
            45 Day Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Forward · reverse · date difference
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FortyFiveDayForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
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
