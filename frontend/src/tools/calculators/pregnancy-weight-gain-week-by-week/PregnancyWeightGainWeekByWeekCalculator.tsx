'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { PregnancyWeightGainWeekByWeekForm } from './PregnancyWeightGainWeekByWeekForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type PregnancyWeightGainWeekByWeekFieldErrors,
  type PregnancyWeightGainWeekByWeekInput,
  type PregnancyWeightGainWeekByWeekResult,
} from './types';
import { validatePregnancyWeightGainWeekByWeekInput } from './validation';

export function PregnancyWeightGainWeekByWeekCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] =
    React.useState<PregnancyWeightGainWeekByWeekInput>(() => initial);
  const [input, setInput] =
    React.useState<PregnancyWeightGainWeekByWeekInput>(() => initial);
  const [errors, setErrors] =
    React.useState<PregnancyWeightGainWeekByWeekFieldErrors>({});
  const [result, setResult] =
    React.useState<PregnancyWeightGainWeekByWeekResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PregnancyWeightGainWeekByWeekInput) => {
    const validation = validatePregnancyWeightGainWeekByWeekInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    metadata.title,
    '',
    'IOM pregnancy weight-gain week-by-week ranges on Omega Calculators.',
    pageUrl,
  ].join('\n');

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
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            IOM week-by-week gestational gain chart (educational).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PregnancyWeightGainWeekByWeekForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Pregnancy Weight Gain: Week by Week Breakdown | Omega Calculators"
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
