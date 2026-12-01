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
import { MarginAndMarkupForm } from './MarginAndMarkupForm';
import {
  createDefaultInput,
  type MarginAndMarkupFieldErrors,
  type MarginAndMarkupInput,
  type MarginAndMarkupResult,
} from './types';
import { validateMarginAndMarkupInput } from './validation';

const FX_NOTE =
  'Cost, revenue, and profit each have their own currency. Amounts normalize into the cost currency before formulas. Changing a currency converts that amount; margin and markup percentages never convert.';

function inputsEqual(a: MarginAndMarkupInput, b: MarginAndMarkupInput): boolean {
  return (
    a.cost === b.cost &&
    a.costCurrency === b.costCurrency &&
    a.compareTwo === b.compareTwo &&
    a.margin === b.margin &&
    a.markup === b.markup &&
    a.revenue === b.revenue &&
    a.revenueCurrency === b.revenueCurrency &&
    a.profit === b.profit &&
    a.profitCurrency === b.profitCurrency &&
    a.margin2 === b.margin2 &&
    a.markup2 === b.markup2 &&
    a.revenue2 === b.revenue2 &&
    a.profit2 === b.profit2
  );
}

export function MarginAndMarkupCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateMarginAndMarkupInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<MarginAndMarkupInput>(() => defaults);
  const [input, setInput] = React.useState<MarginAndMarkupInput>(() => defaults);
  const [errors, setErrors] = React.useState<MarginAndMarkupFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<MarginAndMarkupResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: MarginAndMarkupInput) => {
    const validation = validateMarginAndMarkupInput(next, rates);
    let merged = next;
    if (validation.synced) {
      const synced = { ...validation.synced };
      // Keep the active driver text as typed (avoid cursor jumps / circular writes).
      if (next.driver === 'margin') delete synced.margin;
      if (next.driver === 'markup') delete synced.markup;
      if (next.driver === 'revenue') delete synced.revenue;
      if (next.driver === 'profit') delete synced.profit;
      if (next.driver2 === 'margin') delete synced.margin2;
      if (next.driver2 === 'markup') delete synced.markup2;
      if (next.driver2 === 'revenue') delete synced.revenue2;
      if (next.driver2 === 'profit') delete synced.profit2;
      merged = { ...next, ...synced };
    }
    setInput(merged);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMarginAndMarkupInput(fresh, rates);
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
        `Cost: ${getCurrencySymbol(input.costCurrency)}${input.cost}`,
        `Margin: ${result.scenario1.formattedMargin}%`,
        `Markup: ${result.scenario1.formattedMarkup}%`,
        `Revenue: ${getCurrencySymbol(input.revenueCurrency)}${result.scenario1.formattedRevenue}`,
        `Profit: ${getCurrencySymbol(input.profitCurrency)}${result.scenario1.formattedProfit}`,
        ...(result.scenario2
          ? [
              `Scenario 2 margin: ${result.scenario2.formattedMargin}%`,
              `Scenario 2 markup: ${result.scenario2.formattedMarkup}%`,
              `Scenario 2 revenue: ${getCurrencySymbol(input.revenueCurrency)}${result.scenario2.formattedRevenue}`,
              `Scenario 2 profit: ${getCurrencySymbol(input.profitCurrency)}${result.scenario2.formattedProfit}`,
            ]
          : []),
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
        <MarginAndMarkupForm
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
