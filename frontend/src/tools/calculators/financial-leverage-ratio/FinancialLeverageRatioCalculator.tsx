'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { FinancialLeverageRatioForm } from './FinancialLeverageRatioForm';
import { FinancialLeverageRatioResults } from './FinancialLeverageRatioResults';
import {
  createDefaultInput,
  type FinancialLeverageRatioFieldErrors,
  type FinancialLeverageRatioInput,
  type FinancialLeverageRatioResult,
} from './types';
import { validateFinancialLeverageRatioInput } from './validation';

function inputsEqual(
  a: FinancialLeverageRatioInput,
  b: FinancialLeverageRatioInput
): boolean {
  return (
    a.currentAssets === b.currentAssets &&
    a.nonCurrentAssets === b.nonCurrentAssets &&
    a.totalEquity === b.totalEquity &&
    a.currency === b.currency
  );
}

export function FinancialLeverageRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] =
    React.useState<FinancialLeverageRatioInput>(() => defaults);
  const [input, setInput] = React.useState<FinancialLeverageRatioInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<FinancialLeverageRatioFieldErrors>({});
  const [result, setResult] =
    React.useState<FinancialLeverageRatioResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: FinancialLeverageRatioInput) => {
    const validation = validateFinancialLeverageRatioInput(next);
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
    const validation = validateFinancialLeverageRatioInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable =
    result &&
    result.formattedFinancialLeverage != null &&
    result.status !== 'zeroEquity';
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Total assets: ${symbol}${result.formattedTotalAssets}`,
        `Total equity: ${symbol}${result.formattedTotalEquity}`,
        `Financial leverage: ${result.formattedFinancialLeverage}×`,
        result.formattedTotalLiabilities
          ? `Implied liabilities: ${symbol}${result.formattedTotalLiabilities}`
          : null,
        'Formula: FL = Total Assets / Total Equity',
      ]
        .filter(Boolean)
        .join('\n')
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
 Equity multiplier; Financial leverage = Total assets ÷ Total equity.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FinancialLeverageRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <FinancialLeverageRatioResults result={result} />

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
