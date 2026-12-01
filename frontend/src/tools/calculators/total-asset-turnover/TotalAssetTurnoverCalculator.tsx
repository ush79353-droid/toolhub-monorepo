'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { TotalAssetTurnoverForm } from './TotalAssetTurnoverForm';
import { TotalAssetTurnoverResults } from './TotalAssetTurnoverResults';
import {
  createDefaultInput,
  createEmptyInput,
  type TotalAssetTurnoverFieldErrors,
  type TotalAssetTurnoverInput,
  type TotalAssetTurnoverResult,
} from './types';
import { validateTotalAssetTurnoverInput } from './validation';

function inputsEqual(
  a: TotalAssetTurnoverInput,
  b: TotalAssetTurnoverInput
): boolean {
  return (
    a.beginningAssets === b.beginningAssets &&
    a.endingAssets === b.endingAssets &&
    a.revenue === b.revenue &&
    a.currency === b.currency
  );
}

export function TotalAssetTurnoverCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<TotalAssetTurnoverInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<TotalAssetTurnoverInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<TotalAssetTurnoverFieldErrors>(
    {}
  );
  const [result, setResult] =
    React.useState<TotalAssetTurnoverResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: TotalAssetTurnoverInput) => {
    const validation = validateTotalAssetTurnoverInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateTotalAssetTurnoverInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable =
    result != null &&
    result.formattedTotalAssetTurnover != null &&
    result.status !== 'zeroAverageAssets';
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Beginning assets: ${symbol}${result!.formattedBeginningAssets}`,
        `Ending assets: ${symbol}${result!.formattedEndingAssets}`,
        `Average assets: ${symbol}${result!.formattedAverageAssets}`,
        `Revenue: ${symbol}${result!.formattedRevenue}`,
        `Total asset turnover: ${result!.formattedTotalAssetTurnover}x`,
        'Formula: TAT = Revenue / Average Total Assets',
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
            TAT = Revenue ÷ Average total assets.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TotalAssetTurnoverForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <TotalAssetTurnoverResults result={result} />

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
