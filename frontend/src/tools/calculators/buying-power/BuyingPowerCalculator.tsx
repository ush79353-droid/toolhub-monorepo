'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BuyingPowerForm } from './BuyingPowerForm';
import { BuyingPowerResults } from './BuyingPowerResults';
import {
  createDefaultInput,
  createEmptyInput,
  type BuyingPowerFieldErrors,
  type BuyingPowerInput,
  type BuyingPowerResult,
} from './types';
import { US_CPI_MAX_YEAR } from './us-cpi-u-annual';
import { validateBuyingPowerInput } from './validation';

function inputsEqual(a: BuyingPowerInput, b: BuyingPowerInput): boolean {
  return (
    a.amount === b.amount &&
    a.referenceYear === b.referenceYear &&
    a.targetYear === b.targetYear
  );
}

export function BuyingPowerCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput(US_CPI_MAX_YEAR);
  const [baseline, setBaseline] = React.useState<BuyingPowerInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<BuyingPowerInput>(() => defaults);
  const [errors, setErrors] = React.useState<BuyingPowerFieldErrors>({});
  const [result, setResult] = React.useState<BuyingPowerResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BuyingPowerInput) => {
    const validation = validateBuyingPowerInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleSwapYears = () => {
    apply({
      ...input,
      referenceYear: input.targetYear,
      targetYear: input.referenceYear,
    });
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
        `Amount: ${result!.formattedOriginalAmount}`,
        `Reference Year: ${result!.referenceYear}`,
        `Target Year: ${result!.targetYear}`,
        `Reference CPI: ${result!.formattedReferenceCPI}`,
        `Target CPI: ${result!.formattedTargetCPI}`,
        `CPI Ratio: ${result!.formattedCpiRatio}`,
        `Dollar Value: ${result!.formattedAdjustedAmount}`,
        `Cumulative Inflation: ${result!.formattedInflationChange}`,
        `Purchasing Power Change: ${result!.formattedPurchasingPowerChange}`,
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
            Compare purchasing power across years using US CPI-U.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BuyingPowerForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onSwapYears={handleSwapYears}
        />

        <BuyingPowerResults result={result} />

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
