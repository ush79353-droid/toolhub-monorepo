'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { ThirtyDayForm } from './ThirtyDayForm';
import {
  createBlankInput,
  createEmptyInput,
  localTodayIso,
  type ThirtyDayFieldErrors,
  type ThirtyDayInput,
  type ThirtyDayResult,
} from './types';
import { evaluateThirtyDay } from './validation';

function inputsEqual(a: ThirtyDayInput, b: ThirtyDayInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ThirtyDayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput('2023-03-01');
  const initialEval = evaluateThirtyDay(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<ThirtyDayFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<ThirtyDayResult | null>(
    () => initialEval.result
  );

  React.useEffect(() => {
    const fresh = createEmptyInput(localTodayIso());
    const evaluation = evaluateThirtyDay(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  }, []);

  const commit = (next: ThirtyDayInput) => {
    const evaluation = evaluateThirtyDay(next);
    let synced = next;
    if (evaluation.result) {
      if (next.lastEdited === 'to') {
        synced = { ...next, fromDate: evaluation.result.startDate };
      } else {
        synced = { ...next, toDate: evaluation.result.endDate };
      }
    }
    setInput(synced);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput(localTodayIso());
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateThirtyDay(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateThirtyDay(blank);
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
            30 Day Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Forward · reverse · working days
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ThirtyDayForm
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
