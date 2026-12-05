'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { AgeInMinutesForm } from './AgeInMinutesForm';
import {
  createBlankInput,
  createEmptyInput,
  localTodayIso,
  type AgeInMinutesFieldErrors,
  type AgeInMinutesInput,
  type AgeInMinutesResult,
} from './types';
import { evaluateAgeInMinutes } from './validation';

function inputsEqual(a: AgeInMinutesInput, b: AgeInMinutesInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function AgeInMinutesCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput(localTodayIso());
  const initialEval = evaluateAgeInMinutes(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<AgeInMinutesFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<AgeInMinutesResult | null>(
    () => initialEval.result
  );

  React.useEffect(() => {
    const fresh = createEmptyInput(localTodayIso());
    const evaluation = evaluateAgeInMinutes(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  }, []);

  const commit = (next: AgeInMinutesInput) => {
    const evaluation = evaluateAgeInMinutes(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput(localTodayIso());
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateAgeInMinutes(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput(localTodayIso());
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateAgeInMinutes(blank);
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
            Age in Minutes Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Calculate how many minutes you have lived using your date of birth
            and a selected reference date.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AgeInMinutesForm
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
