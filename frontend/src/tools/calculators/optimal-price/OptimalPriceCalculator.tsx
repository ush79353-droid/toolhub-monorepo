'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { OptimalPriceForm } from './OptimalPriceForm';
import { OptimalPriceResults } from './OptimalPriceResults';
import {
  createDefaultInput,
  type OptimalPriceFieldErrors,
  type OptimalPriceInput,
  type OptimalPriceResult,
} from './types';
import { validateOptimalPriceInput } from './validation';

function inputsEqual(a: OptimalPriceInput, b: OptimalPriceInput): boolean {
  return (
    a.marginalCost === b.marginalCost &&
    a.marginalRevenue === b.marginalRevenue &&
    a.initialPrice === b.initialPrice &&
    a.initialQuantity === b.initialQuantity &&
    a.finalPrice === b.finalPrice &&
    a.finalQuantity === b.finalQuantity &&
    a.currency === b.currency
  );
}

export function OptimalPriceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<OptimalPriceInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<OptimalPriceInput>(() => defaults);
  const [errors, setErrors] = React.useState<OptimalPriceFieldErrors>({});
  const [result, setResult] = React.useState<OptimalPriceResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: OptimalPriceInput) => {
    const validation = validateOptimalPriceInput(next);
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
    const validation = validateOptimalPriceInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = Boolean(result);
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Elasticity: ${result!.formattedConstantElasticity}`,
        result!.formattedOptimalPrice
          ? `Optimal price: ${symbol}${result!.formattedOptimalPrice}`
          : 'Optimal price: unavailable',
        result!.formattedOptimalQuantity
          ? `Optimal quantity: ${result!.formattedOptimalQuantity}`
          : null,
        result!.formattedProfitAtOptimal
          ? `Profit at optimum: ${symbol}${result!.formattedProfitAtOptimal}`
          : null,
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
            Constant-elasticity profit-maximizing price (MR = MC).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <OptimalPriceForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <OptimalPriceResults result={result} />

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
