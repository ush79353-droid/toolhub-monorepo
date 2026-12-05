'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { OneTwentyDayForm } from './OneTwentyDayForm';
import {
  createBlankInput,
  createEmptyInput,
  type OneTwentyDayFieldErrors,
  type OneTwentyDayInput,
  type OneTwentyDayResult,
} from './types';
import { evaluateOneTwentyDay } from './validation';

function todayIso(): string {
  const now = new Date();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${m}-${d}`;
}

function inputsEqual(a: OneTwentyDayInput, b: OneTwentyDayInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function OneTwentyDayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput('2023-03-01');
  const initialEval = evaluateOneTwentyDay(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<OneTwentyDayFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<OneTwentyDayResult | null>(
    () => initialEval.result
  );

  React.useEffect(() => {
    const fresh = createEmptyInput(todayIso());
    const evaluation = evaluateOneTwentyDay(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  }, []);

  const commit = (next: OneTwentyDayInput) => {
    const evaluation = evaluateOneTwentyDay(next);
    // Keep the paired date field in sync for display/share
    let synced = next;
    if (evaluation.result) {
      if (next.lastEdited === 'from') {
        synced = { ...next, toDate: evaluation.result.endDate };
      } else {
        synced = { ...next, fromDate: evaluation.result.startDate };
      }
    }
    setInput(synced);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput(todayIso());
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateOneTwentyDay(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateOneTwentyDay(blank);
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
            120 Day Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Forward · reverse · inclusive/exclusive
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <OneTwentyDayForm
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
