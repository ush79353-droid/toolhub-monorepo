'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
  isCurrencyRateUsable,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import {
  moneyAmountToInputString,
  parseMoneyInput,
} from '@/tools/shared/money-value';
import { SellingLeaveDaysForm } from './SellingLeaveDaysForm';
import {
  createDefaultInput,
  type SellingLeaveDaysFieldErrors,
  type SellingLeaveDaysInput,
  type SellingLeaveDaysResult,
} from './types';
import { validateSellingLeaveDaysInput } from './validation';

const FX_NOTE =
  'Base pay and payout each have their own currency. Math runs in the base-pay currency; the result converts for display. Leave days are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: SellingLeaveDaysInput,
  b: SellingLeaveDaysInput
): boolean {
  return (
    a.frequency === b.frequency &&
    a.basePay === b.basePay &&
    a.basePayCurrency === b.basePayCurrency &&
    a.leaveDays === b.leaveDays &&
    a.resultCurrency === b.resultCurrency
  );
}

export function SellingLeaveDaysCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState(defaults);
  const [errors, setErrors] = React.useState<SellingLeaveDaysFieldErrors>({});
  const [result, setResult] = React.useState<SellingLeaveDaysResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: SellingLeaveDaysInput) => {
    const validation = validateSellingLeaveDaysInput(next, rates);
    setConversionError(null);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const canConvertPair = (from: SupportedCurrency, to: SupportedCurrency) => {
    if (from === to) return true;
    return (
      rates.available &&
      isCurrencyRateUsable(rates.rates, from) &&
      isCurrencyRateUsable(rates.rates, to)
    );
  };

  const handleBaseCurrencyChange = (next: SupportedCurrency) => {
    if (input.basePayCurrency === next) return;
    const amount = parseMoneyInput(input.basePay);
    if (Number.isFinite(amount) && input.basePay.trim() !== '') {
      if (!canConvertPair(input.basePayCurrency, next)) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      const converted = convertCurrency({
        amount,
        from: input.basePayCurrency,
        to: next,
        rates: rates.rates,
      });
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({
        ...input,
        basePayCurrency: next,
        basePay: moneyAmountToInputString(converted.amount),
      });
      return;
    }
    apply({ ...input, basePayCurrency: next });
  };

  const handleResultCurrencyChange = (next: SupportedCurrency) => {
    if (input.resultCurrency === next) return;
    if (!canConvertPair(input.basePayCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, resultCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateSellingLeaveDaysInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setConversionError(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Frequency: ${result.frequency}`,
        `Base pay: ${getCurrencySymbol(input.basePayCurrency)}${input.basePay} ${input.basePayCurrency}`,
        `Leave days: ${input.leaveDays}`,
        `Payout: ${getCurrencySymbol(result.resultCurrency)}${result.formattedPayout} ${result.resultCurrency}`,
        `Assumption: ${result.workingDaysPerYear} working days/year`,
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
            {currencyNote}
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SellingLeaveDaysForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onBaseCurrencyChange={handleBaseCurrencyChange}
          onResultCurrencyChange={handleResultCurrencyChange}
          conversionError={conversionError}
          ratesWarning={ratesStatus.warning}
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
