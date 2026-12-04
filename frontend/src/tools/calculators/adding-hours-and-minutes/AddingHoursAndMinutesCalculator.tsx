'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { AddingHoursAndMinutesForm } from './AddingHoursAndMinutesForm';
import {
  createBlankInput,
  createEmptyInput,
  type AddingHoursMinutesFieldErrors,
  type AddingHoursMinutesInput,
  type AddingHoursMinutesResult,
} from './types';
import { evaluateAddingHoursMinutes } from './validation';

function inputsEqual(
  a: AddingHoursMinutesInput,
  b: AddingHoursMinutesInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function AddingHoursAndMinutesCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateAddingHoursMinutes(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<AddingHoursMinutesFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<AddingHoursMinutesResult | null>(
    () => initialEval.result
  );

  const commit = (next: AddingHoursMinutesInput) => {
    const evaluation = evaluateAddingHoursMinutes(next);
    const synced =
      evaluation.normalizedEntries != null
        ? { ...next, entries: evaluation.normalizedEntries }
        : next;
    setInput(synced);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateAddingHoursMinutes(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateAddingHoursMinutes(blank);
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
            Add up to 20 time values
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Choose the number of time values you want to add together, enter
            the hours and minutes, and get the total.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AddingHoursAndMinutesForm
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
