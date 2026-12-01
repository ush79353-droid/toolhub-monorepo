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
import { RevenueForm } from './RevenueForm';
import {
  createDefaultDraft,
  type RevenueDraft,
  type RevenueFieldErrors,
  type RevenueResult,
} from './types';
import { validateRevenueInput } from './validation';

function draftsEqual(a: RevenueDraft, b: RevenueDraft): boolean {
  return (
    a.price === b.price &&
    a.priceCurrency === b.priceCurrency &&
    a.quantity === b.quantity &&
    a.totalRevenue === b.totalRevenue &&
    a.totalRevenueCurrency === b.totalRevenueCurrency
  );
}

const REVENUE_CURRENCY_NOTE =
  'Price and total revenue use independent currencies. Amounts are normalized into the price currency before Price × Quantity. Quantity is never converted.';

export function RevenueCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultDraft();
  const initial = validateRevenueInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<RevenueDraft>(() => defaults);
  const [input, setInput] = React.useState<RevenueDraft>(() => defaults);
  const [errors, setErrors] = React.useState<RevenueFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<RevenueResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: RevenueDraft) => {
    setInput(next);
    const validation = validateRevenueInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultDraft();
    const validation = validateRevenueInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const currencyNote = ratesStatus.available
    ? REVENUE_CURRENCY_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const dirty = !draftsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Price: ${getCurrencySymbol(result.calcCurrency)}${result.formattedPrice}`,
        `Quantity: ${result.formattedQuantity}`,
        `Total revenue: ${getCurrencySymbol(result.totalRevenueCurrency)}${result.formattedTotalRevenue}`,
        `Solved: ${result.solvedField}`,
        result.summaryText,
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
          <p className="text-xs font-normal text-muted-foreground">
            Price × Quantity · solve any one field · independent FX on money
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-muted-foreground">{currencyNote}</p>
        <RevenueForm input={input} errors={errors} result={result} onChange={apply} />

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
