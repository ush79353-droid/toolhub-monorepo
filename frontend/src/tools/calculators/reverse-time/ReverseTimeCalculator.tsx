'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { ReverseTimeForm } from './ReverseTimeForm';
import { ReverseTimeResults } from './ReverseTimeResults';
import {
  TIME_UNIT_FIELDS,
  createBlankInput,
  createEmptyInput,
  type ReverseTimeFieldErrors,
  type ReverseTimeInput,
  type ReverseTimeResult,
} from './types';
import { evaluateReverseTime } from './validation';

function inputsEqual(a: ReverseTimeInput, b: ReverseTimeInput): boolean {
  return TIME_UNIT_FIELDS.every(
    (f) => a[f.inputKey] === b[f.inputKey]
  );
}

export function ReverseTimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateReverseTime(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<ReverseTimeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<ReverseTimeResult | null>(
    () => initialEval.result
  );

  const commit = (next: ReverseTimeInput) => {
    const evaluation = evaluateReverseTime(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateReverseTime(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateReverseTime(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const hasPartialInput = TIME_UNIT_FIELDS.some(
    (f) => input[f.inputKey].trim() !== ''
  );
  const summary =
    result != null && result.fieldResults.length > 0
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
            Reverse Time Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Frequency → interval (T = 1/f)
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ReverseTimeForm input={input} errors={errors} onChange={commit} />
        <ReverseTimeResults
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
          clearDisabled={!dirty && !(result && result.fieldResults.length)}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
