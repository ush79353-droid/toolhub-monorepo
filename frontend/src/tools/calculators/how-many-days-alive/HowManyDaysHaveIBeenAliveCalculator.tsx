'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { HowManyDaysAliveForm } from './HowManyDaysAliveForm';
import {
  createBlankInput,
  createEmptyInput,
  localTodayIso,
  type DaysAliveFieldErrors,
  type DaysAliveInput,
  type DaysAliveResult,
} from './types';
import { evaluateDaysAlive } from './validation';

function inputsEqual(a: DaysAliveInput, b: DaysAliveInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HowManyDaysHaveIBeenAliveCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput(localTodayIso());
  const initialEval = evaluateDaysAlive(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<DaysAliveFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<DaysAliveResult | null>(
    () => initialEval.result
  );

  React.useEffect(() => {
    const fresh = createEmptyInput(localTodayIso());
    const evaluation = evaluateDaysAlive(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  }, []);

  const commit = (next: DaysAliveInput) => {
    const evaluation = evaluateDaysAlive(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput(localTodayIso());
    setBaseline(fresh);
    commit(fresh);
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
            How Many Days Have I Been Alive Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Calculate exact calendar days since your birth date.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HowManyDaysAliveForm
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
