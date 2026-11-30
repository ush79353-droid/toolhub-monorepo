'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  CURRENCY_CONVERSION_STALE_NOTE,
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { CurrencyForm } from './CurrencyForm';
import {
  createDefaultInput,
  inputsEqual,
  type CurrencyCalculatorFieldErrors,
  type CurrencyCalculatorInput,
  type CurrencyCalculatorResult,
} from './types';
import { validateCurrencyCalculatorInput } from './validation';

const FX_NOTE =
  'From and To are independent currencies. Conversion uses the stored Omega FX rate map (amount × rate[to] / rate[from]). Missing rates block conversion; stale rates warn but still convert. Same-currency conversion does not need a rate.';

export function CurrencyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CurrencyCalculatorInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CurrencyCalculatorInput>(() => defaults);
  const [errors, setErrors] = React.useState<CurrencyCalculatorFieldErrors>({});
  const [result, setResult] = React.useState<CurrencyCalculatorResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const handleChange = (next: CurrencyCalculatorInput) => {
    setInput(next);
    setErrors({});
    setResult(null);
  };

  const handleCalculate = () => {
    const validation = validateCurrencyCalculatorInput(input, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : `${CURRENCY_CONVERSION_UNAVAILABLE_NOTE} ${FX_NOTE}`;
  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `${result.formattedAmount} ${result.fromCurrency} = ${result.formattedConvertedAmount} ${result.toCurrency}`,
        `1 ${result.fromCurrency} = ${result.formattedRateFromTo} ${result.toCurrency}`,
        result.fetchedAt ? `Rates as of ${result.fetchedAt}` : 'Rate timestamp unavailable',
        result.isStale ? CURRENCY_CONVERSION_STALE_NOTE : null,
        currencyNote,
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
            Convert an amount between currencies with live stored exchange rates.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{currencyNote}</p>
        <CurrencyForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCalculate={handleCalculate}
          onClear={handleReset}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
