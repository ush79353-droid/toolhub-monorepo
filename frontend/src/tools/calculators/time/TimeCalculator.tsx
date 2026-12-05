'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { TimeForm } from './TimeForm';
import { TimeResults } from './TimeResults';
import {
  MODE_OPTIONS,
  createBlankInput,
  createEmptyInput,
  type TimeCalculationResult,
  type TimeCalculatorFieldErrors,
  type TimeCalculatorInput,
} from './types';
import { evaluateTimeCalculator } from './validation';

function inputsEqual(a: TimeCalculatorInput, b: TimeCalculatorInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function hasAnyInput(input: TimeCalculatorInput): boolean {
  const { modeOpen: _m, mode: _mode, nextDay: _n, ...rest } = input;
  return Object.values(rest).some(
    (v) => typeof v === 'string' && v.trim() !== ''
  );
}

export function TimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateTimeCalculator(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<TimeCalculatorFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<TimeCalculationResult | null>(
    () => initialEval.result
  );

  const commit = (next: TimeCalculatorInput) => {
    const evaluation = evaluateTimeCalculator(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateTimeCalculator(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateTimeCalculator(blank);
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
            Time Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Add · subtract · multiply · divide · date/time
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TimeForm input={input} errors={errors} onChange={commit} />
        <TimeResults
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
