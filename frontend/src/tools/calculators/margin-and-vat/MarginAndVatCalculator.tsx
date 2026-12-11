'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { moneyAmountToInputString } from '@/tools/shared/money-value';
import { MarginAndVatForm } from './MarginAndVatForm';
import {
  createDefaultInput,
  type MarginVatFieldErrors,
  type MarginVatInput,
  type MarginVatResult,
} from './types';
import { formatResultSummary } from './calculation';
import { validateMarginVatInput } from './validation';

const FX_NOTE =
  'Net cost, gross cost, net price, gross price, and profit each have their own currency. Amounts are normalized into the net-cost currency before margin/VAT math. Currency-only changes do not alter VAT, margin, or markup percentages.';

function syncDerivedFields(input: MarginVatInput, result: MarginVatResult): MarginVatInput {
  const next = { ...input };
  const driver = input.driver;

  if (driver !== 'vat') {
    next.vatPercent = result.formattedVatPercent;
  }

  if (driver !== 'netCost' && result.netCost !== null) {
    next.netCost = moneyAmountToInputString(result.netCost);
  }
  if (driver !== 'grossCost' && result.grossCost !== null) {
    next.grossCost = moneyAmountToInputString(result.grossCost);
  }
  if (driver !== 'margin' && result.marginPercent !== null) {
    next.marginPercent = result.formattedMarginPercent;
  }
  if (driver !== 'markup' && result.markupPercent !== null) {
    next.markupPercent = result.formattedMarkupPercent;
  }
  if (driver !== 'netPrice' && result.netPrice !== null) {
    next.netPrice = moneyAmountToInputString(result.netPrice);
  }
  if (driver !== 'grossPrice' && result.grossPrice !== null) {
    next.grossPrice = moneyAmountToInputString(result.grossPrice);
  }
  if (driver !== 'profit' && result.profit !== null) {
    next.profit = moneyAmountToInputString(result.profit);
  }

  return next;
}

export function MarginAndVatCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [input, setInput] = React.useState<MarginVatInput>(() => defaults);
  const [errors, setErrors] = React.useState<MarginVatFieldErrors>({});
  const [result, setResult] = React.useState<MarginVatResult | null>(null);

  const apply = (next: MarginVatInput) => {
    const validation = validateMarginVatInput(next, rates);
    setErrors(validation.errors);
    if (validation.isValid && validation.result) {
      const synced = syncDerivedFields(next, validation.result);
      setInput(synced);
      setResult(validation.result);
    } else {
      setInput(next);
      setResult(null);
    }
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setErrors({});
    setResult(null);
  };

  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const isDefault =
    input.vatPercent === defaults.vatPercent &&
    input.netCost === defaults.netCost &&
    input.grossCost === defaults.grossCost &&
    input.marginPercent === defaults.marginPercent &&
    input.markupPercent === defaults.markupPercent &&
    input.netPrice === defaults.netPrice &&
    input.grossPrice === defaults.grossPrice &&
    input.profit === defaults.profit;

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, result, pageUrl);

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
        <MarginAndVatForm input={input} errors={errors} onChange={apply} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled={isDefault}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
