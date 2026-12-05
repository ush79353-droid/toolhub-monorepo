'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { DayOfTheWeekForm } from './DayOfTheWeekForm';
import { DayOfTheWeekResults } from './DayOfTheWeekResults';
import {
  createBlankInput,
  createEmptyInput,
  localTodayIso,
  type DayOfWeekFieldErrors,
  type DayOfWeekInput,
  type DayOfWeekResult,
} from './types';
import { evaluateDayOfWeek } from './validation';

function inputsEqual(a: DayOfWeekInput, b: DayOfWeekInput): boolean {
  return a.selectedDate === b.selectedDate;
}

export function DayOfTheWeekCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const today = localTodayIso();
  const initial = createEmptyInput(today);
  const initialEval = evaluateDayOfWeek(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<DayOfWeekFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<DayOfWeekResult | null>(
    () => initialEval.result
  );

  const commit = (next: DayOfWeekInput) => {
    const evaluation = evaluateDayOfWeek(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const evaluation = evaluateDayOfWeek(input);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    commit(blank);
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
            Day of the Week Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Gregorian date → weekday
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DayOfTheWeekForm input={input} errors={errors} onChange={commit} />
        <DayOfTheWeekResults result={result} />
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
