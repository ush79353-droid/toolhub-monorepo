'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  formatResultSummary,
  getPresentDateInfo,
} from './calculation';
import { DayOfTheYearForm } from './DayOfTheYearForm';
import { DayOfTheYearResults } from './DayOfTheYearResults';
import {
  createEmptyInput,
  localTodayIso,
  type DayOfYearFieldErrors,
  type DayOfYearInput,
  type DayOfYearResult,
  type PresentDateInfo,
} from './types';
import { evaluateDayOfYear } from './validation';

function inputsEqual(a: DayOfYearInput, b: DayOfYearInput): boolean {
  return a.selectedDate === b.selectedDate;
}

export function DayOfTheYearCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const today = localTodayIso();
  const initial = createEmptyInput(today);
  const initialEval = evaluateDayOfYear(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [present, setPresent] = React.useState<PresentDateInfo>(() =>
    getPresentDateInfo(today)
  );
  const [errors, setErrors] = React.useState<DayOfYearFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<DayOfYearResult | null>(
    () => initialEval.result
  );

  const commit = (next: DayOfYearInput) => {
    const evaluation = evaluateDayOfYear(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const refreshed = localTodayIso();
    setPresent(getPresentDateInfo(refreshed));
    const evaluation = evaluateDayOfYear(input);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const refreshed = localTodayIso();
    const fresh = createEmptyInput(refreshed);
    setPresent(getPresentDateInfo(refreshed));
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateDayOfYear(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null
      ? formatResultSummary(
          result,
          typeof window !== 'undefined'
            ? window.location.href
            : `/tools/${metadata.slug}`
        )
      : '';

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
            Day of the year
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Ordinal day · remaining · leap year
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DayOfTheYearForm input={input} errors={errors} onChange={commit} />
        <DayOfTheYearResults present={present} result={result} />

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
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
