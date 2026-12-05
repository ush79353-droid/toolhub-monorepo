'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { ReadingTimeForm } from './ReadingTimeForm';
import {
  createBlankInput,
  createEmptyInput,
  type ReadingTimeFieldErrors,
  type ReadingTimeInput,
  type ReadingTimeResult,
} from './types';
import { evaluateReadingTime } from './validation';

function inputsEqual(a: ReadingTimeInput, b: ReadingTimeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function hasAnyInput(input: ReadingTimeInput): boolean {
  return (
    input.bookLength.trim() !== '' ||
    input.readingSpeed.trim() !== '' ||
    input.dailyReadingHours.trim() !== '' ||
    input.dailyReadingMinutes.trim() !== ''
  );
}

export function ReadingTimeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateReadingTime(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<ReadingTimeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<ReadingTimeResult | null>(
    () => initialEval.result
  );

  const commit = (next: ReadingTimeInput) => {
    const evaluation = evaluateReadingTime(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateReadingTime(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateReadingTime(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null
      ? formatResultSummary(
          {
            readerType: input.readerType,
            readingSpeed: input.readingSpeed,
            readingSpeedUnit: input.readingSpeedUnit,
            bookLength: input.bookLength,
            dailyReadingMinutes: input.dailyReadingMinutes,
          },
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
            Reading Time Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Book length · reading speed · daily pace
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ReadingTimeForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        {!result && hasAnyInput(input) ? (
          <p className="text-sm text-muted-foreground" role="status">
            Fix validation errors to see reading time.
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
