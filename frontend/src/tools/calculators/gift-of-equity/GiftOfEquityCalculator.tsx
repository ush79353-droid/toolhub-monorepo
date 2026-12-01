'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { GiftOfEquityForm } from './GiftOfEquityForm';
import { GiftOfEquityResults } from './GiftOfEquityResults';
import {
  createDefaultInput,
  type GiftOfEquityFieldErrors,
  type GiftOfEquityInput,
  type GiftOfEquityResult,
} from './types';
import { validateGiftOfEquityInput } from './validation';

function inputsEqual(a: GiftOfEquityInput, b: GiftOfEquityInput): boolean {
  return (
    a.mode === b.mode &&
    a.marketValue === b.marketValue &&
    a.salesPrice === b.salesPrice &&
    a.giftOfEquity === b.giftOfEquity &&
    a.currency === b.currency
  );
}

export function GiftOfEquityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<GiftOfEquityInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<GiftOfEquityInput>(() => defaults);
  const [errors, setErrors] = React.useState<GiftOfEquityFieldErrors>({});
  const [result, setResult] = React.useState<GiftOfEquityResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GiftOfEquityInput) => {
    const validation = validateGiftOfEquityInput(next);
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
    const validation = validateGiftOfEquityInput(fresh);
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
        `Market value: ${symbol}${result.formattedMarketValue} ${result.currency}`,
        `Sales price: ${symbol}${result.formattedSalesPrice} ${result.currency}`,
        `Gift of equity: ${symbol}${result.formattedGiftOfEquity} ${result.currency}`,
        'Formula: Gift of Equity = Market Value − Sales Price',
        result.isNegativeDifference
          ? 'Note: negative difference is not a positive gift of equity.'
          : 'Mathematical estimate only; lender, tax, and legal eligibility may differ.',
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
            Estimate gift of equity as market value minus sales price, or
            reverse-solve sales price or market value.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GiftOfEquityForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <GiftOfEquityResults result={result} />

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
