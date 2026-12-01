'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatDisplayDate } from './calculation';
import { PostJudgmentInterestForm } from './PostJudgmentInterestForm';
import {
  createDefaultInput,
  type PostJudgmentInterestFieldErrors,
  type PostJudgmentInterestInput,
  type PostJudgmentInterestResult,
} from './types';
import { validatePostJudgmentInterestInput } from './validation';

function inputsEqual(a: PostJudgmentInterestInput, b: PostJudgmentInterestInput): boolean {
  return (
    a.judgmentAmount === b.judgmentAmount &&
    a.interestRatePercent === b.interestRatePercent &&
    a.judgmentDate === b.judgmentDate &&
    a.writDate === b.writDate
  );
}

export function PostJudgmentInterestCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validatePostJudgmentInterestInput(defaults);
  const [baseline, setBaseline] = React.useState<PostJudgmentInterestInput>(() => defaults);
  const [input, setInput] = React.useState<PostJudgmentInterestInput>(() => defaults);
  const [errors, setErrors] = React.useState<PostJudgmentInterestFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<PostJudgmentInterestResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PostJudgmentInterestInput) => {
    setInput(next);
    const validation = validatePostJudgmentInterestInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validatePostJudgmentInterestInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Judgment amount: $${input.judgmentAmount}`,
        `Interest rate: ${input.interestRatePercent}%`,
        `Date of judgment: ${formatDisplayDate(input.judgmentDate)}`,
        `Date of writ: ${formatDisplayDate(input.writDate)}`,
        `Time passed: ${result.formattedWeeks} wks ${result.formattedLeftoverDays} days (${result.elapsedDays} days)`,
        `Accumulated interest: $${result.formattedAccumulatedInterest}`,
        'Simple interest on a 365-day year. Confirm the statutory rate separately (e.g. Federal Reserve).',
      ].join('\n')
    : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Fixed USD simple interest using elapsed calendar days ÷ 365. Rates are not fetched
            automatically.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PostJudgmentInterestForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
