'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
  isCurrencyRateUsable,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { moneyAmountToInputString, parseMoneyInput } from '@/tools/shared/money-value';
import { CreditCardPaymentForm } from './CreditCardPaymentForm';
import { CreditCardPaymentResults } from './CreditCardPaymentResults';
import {
  createDefaultInput,
  type CreditCardPaymentFieldErrors,
  type CreditCardPaymentInput,
  type CreditCardPaymentResult,
} from './types';
import { validateCreditCardPaymentInput } from './validation';

const FX_NOTE =
  'Balance and minimum-payment floor each have their own currency and are normalized into the balance currency before calculating. APR %, percentages, term, and dates are never converted.';

function inputsEqual(
  a: CreditCardPaymentInput,
  b: CreditCardPaymentInput
): boolean {
  return (
    a.paymentMode === b.paymentMode &&
    a.balance === b.balance &&
    a.balanceCurrency === b.balanceCurrency &&
    a.dueDate === b.dueDate &&
    a.aprPercent === b.aprPercent &&
    a.termYears === b.termYears &&
    a.termMonths === b.termMonths &&
    a.minPaymentFloor === b.minPaymentFloor &&
    a.minPaymentFloorCurrency === b.minPaymentFloorCurrency &&
    a.minPaymentPercent === b.minPaymentPercent &&
    a.minPaymentMethod === b.minPaymentMethod &&
    a.compounding === b.compounding
  );
}

type MoneyCurrencyField = 'balanceCurrency' | 'minPaymentFloorCurrency';
type MoneyAmountField = 'balance' | 'minPaymentFloor';

const CURRENCY_AMOUNT: Record<MoneyCurrencyField, MoneyAmountField> = {
  balanceCurrency: 'balance',
  minPaymentFloorCurrency: 'minPaymentFloor',
};

export function CreditCardPaymentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CreditCardPaymentInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CreditCardPaymentInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<CreditCardPaymentFieldErrors>({});
  const [result, setResult] = React.useState<CreditCardPaymentResult | null>(
    null
  );
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateCreditCardPaymentInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: CreditCardPaymentInput) => {
    const validation = validateCreditCardPaymentInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    setConversionError(null);
  };

  const canConvertPair = (from: SupportedCurrency, to: SupportedCurrency) => {
    if (from === to) return true;
    return (
      rates.available &&
      isCurrencyRateUsable(rates.rates, from) &&
      isCurrencyRateUsable(rates.rates, to)
    );
  };

  const handleMoneyCurrencyChange =
    (currencyField: MoneyCurrencyField) => (next: SupportedCurrency) => {
      if (input[currencyField] === next) return;
      const amountField = CURRENCY_AMOUNT[currencyField];
      const amount = parseMoneyInput(input[amountField]);
      const hasAmount = Number.isFinite(amount);

      if (currencyField === 'balanceCurrency') {
        if (
          input.minPaymentFloorCurrency !== next &&
          !canConvertPair(input.minPaymentFloorCurrency, next)
        ) {
          setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
          return;
        }
      } else if (
        next !== input.balanceCurrency &&
        !canConvertPair(next, input.balanceCurrency)
      ) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }

      if (!hasAmount) {
        apply({ ...input, [currencyField]: next });
        return;
      }

      if (!canConvertPair(input[currencyField], next)) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }

      const converted = convertCurrency({
        amount,
        from: input[currencyField],
        to: next,
        rates: rates.rates,
      });
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }

      apply({
        ...input,
        [currencyField]: next,
        [amountField]: moneyAmountToInputString(converted.amount),
      });
    };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCreditCardPaymentInput(fresh, rates);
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
  const balanceSymbol = getCurrencySymbol(input.balanceCurrency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.summary,
        result.breakdown,
        `Balance currency: ${balanceSymbol}`,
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
        <CreditCardPaymentForm
          input={input}
          errors={errors}
          conversionError={conversionError}
          ratesWarning={ratesStatus.warning}
          onChange={apply}
          onBalanceCurrencyChange={handleMoneyCurrencyChange('balanceCurrency')}
          onFloorCurrencyChange={handleMoneyCurrencyChange(
            'minPaymentFloorCurrency'
          )}
        />

        <CreditCardPaymentResults
          result={result}
          hasErrors={Object.keys(errors).length > 0}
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
