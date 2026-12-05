'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { NewYearCountdownForm } from './NewYearCountdownForm';
import {
  createBlankInput,
  createEmptyInput,
  toDatetimeLocalValue,
  type NewYearCountdownFieldErrors,
  type NewYearCountdownInput,
  type NewYearCountdownResult,
} from './types';
import { evaluateNewYearCountdown } from './validation';

function inputsEqual(
  a: NewYearCountdownInput,
  b: NewYearCountdownInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function NewYearCountdownCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = React.useMemo(() => createEmptyInput(new Date()), []);
  const initialEval = evaluateNewYearCountdown(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<NewYearCountdownFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<NewYearCountdownResult | null>(
    () => initialEval.result
  );

  const commit = React.useCallback((next: NewYearCountdownInput) => {
    const evaluation = evaluateNewYearCountdown(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  }, []);

  const tick = React.useCallback(() => {
    setInput((prev) => {
      const next: NewYearCountdownInput = prev.fromFollowsNow
        ? { ...prev, fromIsoLocal: toDatetimeLocalValue(new Date()) }
        : prev;
      const evaluation = evaluateNewYearCountdown(next);
      setErrors(evaluation.errors);
      setResult(evaluation.result);
      return next;
    });
  }, []);

  React.useEffect(() => {
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [tick]);

  React.useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'visible') tick();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [tick]);

  /** Reload restores current local time + live sync (Clear control removed). */
  const handleReload = () => {
    const fresh = createEmptyInput(new Date());
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    commit(blank);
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
            New Year Countdown Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Days, hours, minutes, and seconds until January 1.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NewYearCountdownForm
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
