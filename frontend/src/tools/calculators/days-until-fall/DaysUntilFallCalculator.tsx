'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { DaysUntilFallForm } from './DaysUntilFallForm';
import {
  createEmptyInput,
  localTodayIso,
  type DaysUntilFallFieldErrors,
  type DaysUntilFallInput,
  type DaysUntilFallResult,
} from './types';
import { evaluateDaysUntilFall } from './validation';

function inputsEqual(a: DaysUntilFallInput, b: DaysUntilFallInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function DaysUntilFallCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const seed = React.useMemo(() => {
    const base = createEmptyInput(new Date());
    return evaluateDaysUntilFall(base).resolvedInput;
  }, []);
  const seedEval = evaluateDaysUntilFall(seed);

  const [baseline, setBaseline] = React.useState(() => seed);
  const [input, setInput] = React.useState(() => seed);
  const [errors, setErrors] = React.useState<DaysUntilFallFieldErrors>(
    () => seedEval.errors
  );
  const [result, setResult] = React.useState<DaysUntilFallResult | null>(
    () => seedEval.result
  );

  const commit = React.useCallback((next: DaysUntilFallInput) => {
    const evaluation = evaluateDaysUntilFall(next);
    setInput(evaluation.resolvedInput);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  }, []);

  React.useEffect(() => {
    const fresh = evaluateDaysUntilFall(
      createEmptyInput(new Date())
    ).resolvedInput;
    setBaseline(fresh);
    commit(fresh);
  }, [commit]);

  const tick = React.useCallback(() => {
    setInput((prev) => {
      const next: DaysUntilFallInput =
        prev.fromFollowsNow && prev.fromDate === localTodayIso()
          ? { ...prev }
          : prev;
      const evaluation = evaluateDaysUntilFall(next);
      setErrors(evaluation.errors);
      setResult(evaluation.result);
      return evaluation.resolvedInput;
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

  const handleReload = () => {
    const fresh = evaluateDaysUntilFall(
      createEmptyInput(new Date())
    ).resolvedInput;
    setBaseline(fresh);
    commit(fresh);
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
            Days Until Fall Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Count down to the next autumnal equinox by hemisphere.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DaysUntilFallForm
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
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
