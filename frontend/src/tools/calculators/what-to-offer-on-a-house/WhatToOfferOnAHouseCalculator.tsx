'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { WhatToOfferForm } from './WhatToOfferForm';
import { WhatToOfferResults } from './WhatToOfferResults';
import {
  createDefaultInput,
  type WhatToOfferFieldErrors,
  type WhatToOfferInput,
  type WhatToOfferResult,
} from './types';
import { validateWhatToOfferInput } from './validation';

function inputsEqual(a: WhatToOfferInput, b: WhatToOfferInput): boolean {
  return (
    a.fairMarketValue === b.fairMarketValue &&
    a.renovationCost === b.renovationCost &&
    a.discountMode === b.discountMode &&
    a.desiredDiscount === b.desiredDiscount &&
    a.desiredProfit === b.desiredProfit &&
    a.currency === b.currency
  );
}

export function WhatToOfferOnAHouseCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<WhatToOfferInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<WhatToOfferInput>(() => defaults);
  const [errors, setErrors] = React.useState<WhatToOfferFieldErrors>({});
  const [result, setResult] = React.useState<WhatToOfferResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: WhatToOfferInput) => {
    const validation = validateWhatToOfferInput(next);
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
    const validation = validateWhatToOfferInput(fresh);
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
        `FMV: ${symbol}${result.formattedFairMarketValue}`,
        `Renovation: ${symbol}${result.formattedRenovationCost}`,
        `Discount: ${symbol}${result.formattedDiscountAmount}`,
        `Desired profit: ${symbol}${result.formattedDesiredProfit}`,
        result.formattedActionableOfferAmount !== null
          ? `Offer: ${symbol}${result.formattedActionableOfferAmount}`
          : `Mathematical offer: ${symbol}${result.formattedRawOfferAmount} (${result.status})`,
        'Formula: O = FMV − CoR − DD − DP',
        'Simplified negotiation model; not an appraisal or guaranteed accepted offer.',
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
            Estimate an offer from fair market value minus renovation cost,
            desired discount, and desired profit.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WhatToOfferForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <WhatToOfferResults result={result} />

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
