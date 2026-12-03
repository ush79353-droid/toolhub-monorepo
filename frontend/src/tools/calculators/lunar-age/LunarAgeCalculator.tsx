'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { LunarAgeForm } from './LunarAgeForm';
import { LunarAgeResults } from './LunarAgeResults';
import {
  createBlankInput,
  createEmptyInput,
  localTodayIso,
  type LunarAgeFieldErrors,
  type LunarAgeInput,
  type LunarAgeResult,
} from './types';
import { defaultCnyOccurred, evaluateLunarAge } from './validation';

function inputsEqual(a: LunarAgeInput, b: LunarAgeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function LunarAgeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const today = localTodayIso();
  const initial = createEmptyInput(today, defaultCnyOccurred(today));
  const initialEval = evaluateLunarAge(initial, today);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<LunarAgeFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<LunarAgeResult | null>(
    () => initialEval.result
  );

  const commit = (next: LunarAgeInput) => {
    const evaluation = evaluateLunarAge(next, localTodayIso());
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const t = localTodayIso();
    const fresh = createEmptyInput(t, defaultCnyOccurred(t));
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateLunarAge(fresh, t);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const t = localTodayIso();
    const blank = createBlankInput(t, defaultCnyOccurred(t));
    blank.calendarType = input.calendarType;
    blank.chineseMode = input.chineseMode;
    blank.calendarOpen = input.calendarOpen;
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateLunarAge(blank, t);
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
          <h2 className="text-[15px] font-semibold text-accent">Lunar age</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Chinese · Hijri (Umm al-Qura)
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LunarAgeForm
          input={input}
          errors={errors}
          resultAgeDisplay={result != null ? String(result.age) : ''}
          onChange={commit}
        />
        <LunarAgeResults result={result} />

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
