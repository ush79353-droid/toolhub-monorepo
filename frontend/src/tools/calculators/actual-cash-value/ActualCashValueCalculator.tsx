'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { ActualCashValueForm } from './ActualCashValueForm';
import { ActualCashValueResults } from './ActualCashValueResults';
import {
  createDefaultInput,
  type ActualCashValueFieldErrors,
  type ActualCashValueInput,
  type ActualCashValueResult,
} from './types';
import { validateActualCashValueInput } from './validation';

function inputsEqual(
  a: ActualCashValueInput,
  b: ActualCashValueInput
): boolean {
  return (
    a.purchasePrice === b.purchasePrice &&
    a.expectedLife === b.expectedLife &&
    a.expectedLifeUnit === b.expectedLifeUnit &&
    a.currentAge === b.currentAge &&
    a.currentAgeUnit === b.currentAgeUnit &&
    a.currency === b.currency
  );
}

export function ActualCashValueCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<ActualCashValueInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<ActualCashValueInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<ActualCashValueFieldErrors>({});
  const [result, setResult] = React.useState<ActualCashValueResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: ActualCashValueInput) => {
    const validation = validateActualCashValueInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateActualCashValueInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Purchase price: ${symbol}${result.formattedPurchasePrice}`,
        `Actual cash value: ${symbol}${result.formattedActualCashValue}`,
        `Accumulated depreciation: ${symbol}${result.formattedAccumulatedDepreciation}`,
        `Depreciation: ${result.formattedDepreciationPercentage}%`,
        `Remaining life: ${result.formattedRemainingUsefulLife}`,
        'Formula: ACV = P × max(0, 1 − age / expected life)',
        'Simplified estimate: not an insurance settlement.',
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
            Estimate actual cash value after straight-line depreciation from
            purchase price, expected life, and current age.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ActualCashValueForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <ActualCashValueResults result={result} />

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
