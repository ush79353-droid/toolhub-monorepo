'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { US_CPI_MAX_YEAR } from '../buying-power/us-cpi-u-annual';
import { CpiInflationForm } from './CpiInflationForm';
import { CpiInflationResults } from './CpiInflationResults';
import {
  createDefaultInput,
  createEmptyInput,
  type CpiInflationFieldErrors,
  type CpiInflationInput,
  type CpiInflationResult,
} from './types';
import { validateCpiInflationInput } from './validation';

function inputsEqual(a: CpiInflationInput, b: CpiInflationInput): boolean {
  return (
    a.mode === b.mode &&
    a.amount === b.amount &&
    a.baseYear === b.baseYear &&
    a.targetYear === b.targetYear &&
    a.baseCPI === b.baseCPI &&
    a.targetCPI === b.targetCPI &&
    a.yearsSpan === b.yearsSpan
  );
}

export function CpiInflationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput(US_CPI_MAX_YEAR);
  const [baseline, setBaseline] = React.useState<CpiInflationInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CpiInflationInput>(() => defaults);
  const [errors, setErrors] = React.useState<CpiInflationFieldErrors>({});
  const [result, setResult] = React.useState<CpiInflationResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CpiInflationInput) => {
    const validation = validateCpiInflationInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput(US_CPI_MAX_YEAR);
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Mode: ${input.mode}`,
        `Amount: ${input.amount}`,
        input.mode === 'historical'
          ? `Base year: ${input.baseYear} · Target year: ${input.targetYear}`
          : `Base CPI: ${input.baseCPI} · Target CPI: ${input.targetCPI} · Years: ${input.yearsSpan || 'n/a'}`,
        '',
        `Equivalent value: ${result!.formattedEquivalentValue}`,
        `Cumulative inflation: ${result!.formattedCumulativeInflation}`,
        `Average annual inflation: ${result!.formattedAverageAnnualInflation}`,
        `Purchasing power change: ${result!.formattedPurchasingPowerChange}`,
        `Base CPI used: ${result!.formattedBaseCPI}`,
        `Target CPI used: ${result!.formattedTargetCPI}`,
        '',
        result!.sourceSummary,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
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
            Compare money across years using CPI inflation.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CpiInflationForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <CpiInflationResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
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
