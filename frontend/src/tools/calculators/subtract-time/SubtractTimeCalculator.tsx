'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { SubtractTimeForm } from './SubtractTimeForm';
import { SubtractTimeResults } from './SubtractTimeResults';
import {
  createBlankInput,
  createEmptyInput,
  type SubtractTimeFieldErrors,
  type SubtractTimeInput,
  type TimeDifferenceResult,
} from './types';
import { evaluateSubtractTime } from './validation';

function inputsEqual(a: SubtractTimeInput, b: SubtractTimeInput): boolean {
  return (
    a.t1Hours === b.t1Hours &&
    a.t1Minutes === b.t1Minutes &&
    a.t1Seconds === b.t1Seconds &&
    a.t2Hours === b.t2Hours &&
    a.t2Minutes === b.t2Minutes &&
    a.t2Seconds === b.t2Seconds
  );
}

export function SubtractTimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateSubtractTime(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<SubtractTimeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<TimeDifferenceResult | null>(
    () => initialEval.result
  );

  const commit = (next: SubtractTimeInput) => {
    const evaluation = evaluateSubtractTime(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateSubtractTime(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateSubtractTime(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const hasPartialInput = [
    input.t1Hours,
    input.t1Minutes,
    input.t1Seconds,
    input.t2Hours,
    input.t2Minutes,
    input.t2Seconds,
  ].some((v) => v.trim() !== '');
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
            Subtract Time Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Duration difference · hours · minutes · seconds
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SubtractTimeForm input={input} errors={errors} onChange={commit} />
        <SubtractTimeResults
          result={result}
          hasPartialInput={hasPartialInput}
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
