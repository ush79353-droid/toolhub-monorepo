'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { ConsumerSurplusForm } from './ConsumerSurplusForm';
import { ConsumerSurplusResults } from './ConsumerSurplusResults';
import {
  createDefaultInput,
  type ConsumerSurplusFieldErrors,
  type ConsumerSurplusInput,
  type ConsumerSurplusResult,
} from './types';
import { validateConsumerSurplusInput } from './validation';

function inputsEqual(
  a: ConsumerSurplusInput,
  b: ConsumerSurplusInput
): boolean {
  return (
    a.mode === b.mode &&
    a.actualPrice === b.actualPrice &&
    a.willingPrice === b.willingPrice &&
    a.consumerSurplus === b.consumerSurplus &&
    a.currency === b.currency
  );
}

export function ConsumerSurplusCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<ConsumerSurplusInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<ConsumerSurplusInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<ConsumerSurplusFieldErrors>({});
  const [result, setResult] = React.useState<ConsumerSurplusResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: ConsumerSurplusInput) => {
    const validation = validateConsumerSurplusInput(next);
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
    const validation = validateConsumerSurplusInput(fresh);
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
        `Actual price: ${symbol}${result.formattedActualPrice}`,
        `Willing price: ${symbol}${result.formattedWillingPrice}`,
        `Price difference: ${symbol}${result.formattedSignedDifference}`,
        result.formattedConsumerSurplus !== null
          ? `Consumer surplus: ${symbol}${result.formattedConsumerSurplus}`
          : 'Realized consumer surplus: not applicable (price exceeds WTP)',
        result.formattedSavingsPercentage !== null
          ? `Savings relative to WTP: ${result.formattedSavingsPercentage}%`
          : null,
        'Formula: CS = WTP − P',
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
            Measure the benefit from paying less than maximum willingness to
 pay, or reverse-solve willing price or actual price.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ConsumerSurplusForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <ConsumerSurplusResults result={result} />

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
