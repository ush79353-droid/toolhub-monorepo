'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { MarginOfSafetyForm } from './MarginOfSafetyForm';
import {
  createDefaultInput,
  type MarginOfSafetyFieldErrors,
  type MarginOfSafetyInput,
  type MarginOfSafetyResult,
} from './types';
import { validateMarginOfSafetyInput } from './validation';

const FX_NOTE =
  'Each money field has its own currency. Amounts normalize into the current-sales currency before math. Changing a currency converts that amount so the economic margin of safety stays the same. Ratio, percentage, and units are never converted.';

function inputsEqual(a: MarginOfSafetyInput, b: MarginOfSafetyInput): boolean {
  return (
    a.currentSales === b.currentSales &&
    a.currentSalesCurrency === b.currentSalesCurrency &&
    a.breakevenSales === b.breakevenSales &&
    a.breakevenSalesCurrency === b.breakevenSalesCurrency &&
    a.salesVolume === b.salesVolume &&
    a.sellingPricePerUnit === b.sellingPricePerUnit &&
    a.sellingPriceCurrency === b.sellingPriceCurrency &&
    a.costPricePerUnit === b.costPricePerUnit &&
    a.costPriceCurrency === b.costPriceCurrency &&
    a.resultCurrency === b.resultCurrency &&
    a.currentSalesFromPerUnit === b.currentSalesFromPerUnit
  );
}

export function MarginOfSafetyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateMarginOfSafetyInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<MarginOfSafetyInput>(() => defaults);
  const [input, setInput] = React.useState<MarginOfSafetyInput>(() => defaults);
  const [errors, setErrors] = React.useState<MarginOfSafetyFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<MarginOfSafetyResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: MarginOfSafetyInput) => {
    setInput(next);
    const validation = validateMarginOfSafetyInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMarginOfSafetyInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Current sales: ${getCurrencySymbol(input.currentSalesCurrency)}${input.currentSales}`,
        `Breakeven sales: ${getCurrencySymbol(input.breakevenSalesCurrency)}${input.breakevenSales}`,
        `Margin of safety: ${getCurrencySymbol(result.resultCurrency)}${result.formattedMarginOfSafety}`,
        `Margin of safety ratio: ${result.formattedRatio}`,
        `Margin of safety percentage: ${result.formattedPercent}%`,
        `Margin of safety (units): ${result.formattedUnits}`,
        currencyNote,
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MarginOfSafetyForm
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
