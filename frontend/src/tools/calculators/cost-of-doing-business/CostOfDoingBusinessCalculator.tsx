'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { formatResultSummary } from './calculation';
import { CostOfDoingBusinessForm } from './CostOfDoingBusinessForm';
import { CostOfDoingBusinessResults } from './CostOfDoingBusinessResults';
import {
  createDefaultInput,
  type CostOfDoingBusinessFieldErrors,
  type CostOfDoingBusinessInput,
  type CostOfDoingBusinessResult,
} from './types';
import { validateCostOfDoingBusiness } from './validation';

const CURRENCY_CONVERSION_NOTE =
  'Changing currency converts total annual cost and per-day cost using stored exchange rates. Billable days stay the same.';

export function CostOfDoingBusinessCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [input, setInput] = React.useState<CostOfDoingBusinessInput>(() => createDefaultInput());
  const [errors, setErrors] = React.useState<CostOfDoingBusinessFieldErrors>({});
  const [result, setResult] = React.useState<CostOfDoingBusinessResult | null>(null);
  const [incomplete, setIncomplete] = React.useState(true);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const currencyNote = ratesStatus.available
    ? CURRENCY_CONVERSION_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const run = (next: CostOfDoingBusinessInput) => {
    const validation = validateCostOfDoingBusiness(next);
    setErrors(validation.errors);
    setIncomplete(validation.incomplete);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleChange = (next: CostOfDoingBusinessInput) => {
    setConversionError(null);
    setInput(next);
    run(next);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.currency) return;
    if (!rates.available) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    let totalAnnualCost = input.totalAnnualCost;
    if (Number.isFinite(totalAnnualCost)) {
      const converted = convertCurrency({
        amount: totalAnnualCost,
        from: input.currency,
        to: currency,
        rates: rates.rates,
      });
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      totalAnnualCost = converted.amount;
    }
    setConversionError(null);
    handleChange({ ...input, totalAnnualCost, currency });
  };

  const resetAll = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setErrors({});
    setResult(null);
    setIncomplete(true);
    setConversionError(null);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, result, pageUrl);
  const hasFieldErrors = Object.keys(errors).length > 0;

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
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        {conversionError ? (
          <p className="text-xs text-rose-600" role="alert">
            {conversionError}
          </p>
        ) : null}
        {ratesStatus.warning && !conversionError ? (
          <p className="text-xs text-amber-700">{ratesStatus.warning}</p>
        ) : null}
        <CostOfDoingBusinessForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCurrencyChange={handleCurrencyChange}
          onSubmit={(event) => {
            event.preventDefault();
            run(input);
          }}
          onReset={resetAll}
        />
        <CostOfDoingBusinessResults
          result={result}
          invalid={hasFieldErrors}
          incomplete={incomplete}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          copyText={summary}
          shareText={summary}
          onReload={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          onClear={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}