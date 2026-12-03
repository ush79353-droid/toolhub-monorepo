'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { TimeToDecimalForm } from './TimeToDecimalForm';
import {
  createBlankInput,
  createEmptyInput,
  type DecimalTimeResult,
  type TimeToDecimalFieldErrors,
  type TimeToDecimalInput,
} from './types';
import { evaluateTimeToDecimal } from './validation';

function inputsEqual(a: TimeToDecimalInput, b: TimeToDecimalInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function hasAnyInput(input: TimeToDecimalInput): boolean {
  return Object.values(input).some((v) => v.trim() !== '');
}

export function TimeToDecimalCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateTimeToDecimal(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<TimeToDecimalFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<DecimalTimeResult | null>(
    () => initialEval.result
  );

  const commit = (next: TimeToDecimalInput) => {
    const evaluation = evaluateTimeToDecimal(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateTimeToDecimal(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateTimeToDecimal(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null
      ? formatResultSummary(
          input,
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
            Time to Decimal Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Clock HMS → decimal hours / minutes / seconds
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TimeToDecimalForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        {!result && hasAnyInput(input) ? (
          <p className="text-sm text-muted-foreground" role="status">
            Fix validation errors to see decimal outputs.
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
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
