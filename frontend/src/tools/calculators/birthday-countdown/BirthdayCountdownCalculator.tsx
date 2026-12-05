'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary, getNextBirthday } from './calculation';
import { BirthdayCountdownForm } from './BirthdayCountdownForm';
import {
  createBlankInput,
  createDefaultInput,
  toDatetimeLocalValue,
  type BirthdayCountdownFieldErrors,
  type BirthdayCountdownInput,
  type BirthdayCountdownResult,
} from './types';
import { evaluateBirthdayCountdown } from './validation';

function inputsEqual(
  a: BirthdayCountdownInput,
  b: BirthdayCountdownInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function withNextBirthdayTo(
  now: Date,
  base: BirthdayCountdownInput
): BirthdayCountdownInput {
  const next = getNextBirthday(now.getMonth() + 1, now.getDate(), now);
  return {
    ...base,
    fromIsoLocal: toDatetimeLocalValue(now),
    toIsoLocal: toDatetimeLocalValue(next),
  };
}

export function BirthdayCountdownCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = React.useMemo(
    () => withNextBirthdayTo(new Date(), createDefaultInput(new Date())),
    []
  );
  const initialEval = evaluateBirthdayCountdown(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<BirthdayCountdownFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<BirthdayCountdownResult | null>(
    () => initialEval.result
  );

  const commit = React.useCallback((next: BirthdayCountdownInput) => {
    const evaluation = evaluateBirthdayCountdown(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  }, []);

  React.useEffect(() => {
    const fresh = withNextBirthdayTo(
      new Date(),
      createDefaultInput(new Date())
    );
    setBaseline(fresh);
    commit(fresh);
  }, [commit]);

  // Live tick: advance From when synced; always recompute remaining.
  React.useEffect(() => {
    const id = window.setInterval(() => {
      setInput((prev) => {
        const next: BirthdayCountdownInput = prev.fromFollowsNow
          ? { ...prev, fromIsoLocal: toDatetimeLocalValue(new Date()) }
          : prev;
        const evaluation = evaluateBirthdayCountdown(next);
        setErrors(evaluation.errors);
        setResult(evaluation.result);
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleReload = () => {
    const fresh = withNextBirthdayTo(
      new Date(),
      createDefaultInput(new Date())
    );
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
            Birthday Countdown Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Count down to a birthday date and time in days, hours, minutes, and
            seconds.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BirthdayCountdownForm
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
