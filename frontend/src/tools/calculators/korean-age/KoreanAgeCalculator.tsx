'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { KoreanAgeForm } from './KoreanAgeForm';
import { KoreanAgeResults } from './KoreanAgeResults';
import {
  createBlankInput,
  createEmptyInput,
  localCalendarYear,
  type KoreanAgeFieldErrors,
  type KoreanAgeInput,
  type KoreanAgeResult,
} from './types';
import { evaluateKoreanAge } from './validation';

function inputsEqual(a: KoreanAgeInput, b: KoreanAgeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function KoreanAgeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput(localCalendarYear());
  const initialEval = evaluateKoreanAge(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<KoreanAgeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<KoreanAgeResult | null>(
    () => initialEval.result
  );

  const commit = (next: KoreanAgeInput) => {
    const evaluation = evaluateKoreanAge(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput(localCalendarYear());
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateKoreanAge(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput(localCalendarYear());
    blank.method = input.method;
    blank.methodOpen = input.methodOpen;
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateKoreanAge(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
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
          <h2 className="text-[15px] font-semibold text-accent">Korean age</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Traditional 세 · birth year or age
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <KoreanAgeForm
          input={input}
          errors={errors}
          koreanAgeDisplay={
            result != null ? String(result.koreanAge) : ''
          }
          onChange={commit}
        />
        <KoreanAgeResults result={result} />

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
