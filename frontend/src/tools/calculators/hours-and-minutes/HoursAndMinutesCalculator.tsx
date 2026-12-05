'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { HoursAndMinutesForm } from './HoursAndMinutesForm';
import { HoursAndMinutesResults } from './HoursAndMinutesResults';
import {
  createBlankInput,
  createEmptyInput,
  type HoursAndMinutesFieldErrors,
  type HoursAndMinutesInput,
  type HoursAndMinutesResult,
} from './types';
import { evaluateHoursAndMinutes } from './validation';

function inputsEqual(
  a: HoursAndMinutesInput,
  b: HoursAndMinutesInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HoursAndMinutesCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateHoursAndMinutes(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<HoursAndMinutesFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<HoursAndMinutesResult | null>(
    () => initialEval.result
  );

  const commit = (next: HoursAndMinutesInput) => {
    const evaluation = evaluateHoursAndMinutes(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateHoursAndMinutes(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluateHoursAndMinutes(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const hasMeaningful =
    result != null &&
    (result.total.totalMinutes > 0 ||
      input.entries.some(
        (e) => e.hours.trim() !== '' || e.minutes.trim() !== ''
      ));
  const summary =
    result != null && hasMeaningful
      ? formatResultSummary(
          result,
          typeof window !== 'undefined'
            ? window.location.href
            : `/tools/${metadata.slug}`
        )
      : '';

  const totalHours = result?.total.hours ?? null;
  const totalMinutes = result?.total.minutes ?? null;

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
            Hours and minutes
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Multi-row duration adder
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HoursAndMinutesForm
          input={input}
          errors={errors}
          totalHours={totalHours}
          totalMinutes={totalMinutes}
          onChange={commit}
        />
        <HoursAndMinutesResults result={result} />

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
          clearDisabled={!dirty && !hasMeaningful}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
