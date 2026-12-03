'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { TimeDurationForm } from './TimeDurationForm';
import {
  createBlankInput,
  createEmptyInput,
  type DurationResult,
  type TimeDurationFieldErrors,
  type TimeDurationInput,
} from './types';
import { evaluateTimeDuration } from './validation';

function inputsEqual(a: TimeDurationInput, b: TimeDurationInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function hasAnyInput(input: TimeDurationInput): boolean {
  const {
    elapsedNextDay: _en,
    elapsedAllowNegative: _ea,
    clockFormat: _cf,
    cStartPeriod: _sp,
    cEndPeriod: _ep,
    clockNextDay: _cn,
    ...rest
  } = input;
  return Object.values(rest).some(
    (v) => typeof v === 'string' && v.trim() !== ''
  );
}

export function TimeDurationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateTimeDuration(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<TimeDurationFieldErrors>(
    () => initialEval.errors
  );
  const [elapsed, setElapsed] = React.useState<DurationResult | null>(
    () => initialEval.elapsed
  );
  const [clock, setClock] = React.useState<DurationResult | null>(
    () => initialEval.clock
  );

  const commit = (next: TimeDurationInput) => {
    const evaluation = evaluateTimeDuration(next);
    setInput(next);
    setErrors(evaluation.errors);
    setElapsed(evaluation.elapsed);
    setClock(evaluation.clock);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateTimeDuration(fresh);
    setErrors(evaluation.errors);
    setElapsed(evaluation.elapsed);
    setClock(evaluation.clock);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateTimeDuration(blank);
    setErrors(evaluation.errors);
    setElapsed(evaluation.elapsed);
    setClock(evaluation.clock);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = formatResultSummary(
    elapsed,
    clock,
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`
  );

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
            Time Duration Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Elapsed duration · clock intervals
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TimeDurationForm
          input={input}
          errors={errors}
          elapsed={elapsed}
          clock={clock}
          onChange={commit}
        />
        {!elapsed && !clock && hasAnyInput(input) ? (
          <p className="text-sm text-muted-foreground" role="status">
            Fix validation errors to see durations.
          </p>
        ) : null}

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
          clearDisabled={!dirty && !elapsed && !clock}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
