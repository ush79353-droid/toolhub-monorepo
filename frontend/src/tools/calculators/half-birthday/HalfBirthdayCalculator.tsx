'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { HalfBirthdayForm } from './HalfBirthdayForm';
import { HalfBirthdayResults } from './HalfBirthdayResults';
import {
  createEmptyInput,
  localTodayIso,
  type HalfBirthdayFieldErrors,
  type HalfBirthdayInput,
  type HalfBirthdayResult,
} from './types';
import { evaluateHalfBirthday } from './validation';

function inputsEqual(a: HalfBirthdayInput, b: HalfBirthdayInput): boolean {
  return a.birthDate === b.birthDate;
}

export function HalfBirthdayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<HalfBirthdayFieldErrors>({});
  const [result, setResult] = React.useState<HalfBirthdayResult | null>(null);

  const commit = (next: HalfBirthdayInput) => {
    const evaluation = evaluateHalfBirthday(next, localTodayIso());
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const evaluation = evaluateHalfBirthday(input, localTodayIso());
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createEmptyInput();
    setInput(blank);
    setBaseline(blank);
    setErrors({});
    setResult(null);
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
          <h2 className="text-[15px] font-semibold text-accent">
            Half birthday
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Six calendar months · next birthday
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HalfBirthdayForm
          input={input}
          errors={errors}
          nextHalfLabel={
            result
              ? `${result.nextHalfBirthdayWeekday}, ${result.nextHalfBirthdayLabel}`
              : ''
          }
          nextBirthdayLabel={
            result
              ? `${result.nextBirthdayWeekday}, ${result.nextBirthdayLabel}`
              : ''
          }
          onChange={commit}
        />
        <HalfBirthdayResults result={result} />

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
