'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { TimeDifferenceForm } from './TimeDifferenceForm';
import { TimeDifferenceResults } from './TimeDifferenceResults';
import {
  MODE_OPTIONS,
  createBlankInput,
  createEmptyInput,
  type TimeDifferenceFieldErrors,
  type TimeDifferenceInput,
  type TimeDifferenceResult,
} from './types';
import { evaluateTimeDifference } from './validation';

function inputsEqual(
  a: TimeDifferenceInput,
  b: TimeDifferenceInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function hasAnyInput(input: TimeDifferenceInput): boolean {
  const {
    modeOpen: _m,
    mode: _mode,
    nextDay: _n,
    clockFormat: _f,
    startPeriod: _sp,
    endPeriod: _ep,
    ...rest
  } = input;
  return Object.values(rest).some(
    (v) => typeof v === 'string' && v.trim() !== ''
  );
}

function tipForMode(mode: TimeDifferenceInput['mode']): string {
  switch (mode) {
    case 'absolute':
      return 'Tip: Absolute mode reports |Time 1 − Time 2| in hours, minutes, and seconds. Inputs are never swapped.';
    case 'signed':
      return 'Tip: Signed mode keeps the direction of Time 1 − Time 2. A minus sign means Time 2 is longer.';
    case 'clock':
      return 'Tip: To calculate the time difference between two clock times, enter them in 24-hour time format (or use 12-hour with AM/PM). Enable next-day for overnight spans.';
    case 'date-time':
      return 'Tip: Date & time mode uses UTC calendar fields from your inputs so leap days and month lengths are real calendar math.';
  }
}

export function TimeDifferenceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateTimeDifference(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<TimeDifferenceFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<TimeDifferenceResult | null>(
    () => initialEval.result
  );

  const commit = (next: TimeDifferenceInput) => {
    const evaluation = evaluateTimeDifference(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateTimeDifference(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateTimeDifference(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const modeLabel =
    MODE_OPTIONS.find((m) => m.value === input.mode)?.label ?? input.mode;
  const summary =
    result != null
      ? formatResultSummary(
          result,
          modeLabel,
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
            Time Difference Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Durations · clock · date & time
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TimeDifferenceForm
          input={input}
          errors={errors}
          tip={tipForMode(input.mode)}
          onChange={commit}
        />
        <TimeDifferenceResults
          result={result}
          hasPartialInput={hasAnyInput(input)}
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
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
