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
import { CreditCardMinimumPaymentForm } from './CreditCardMinimumPaymentForm';
import { CreditCardMinimumPaymentResults } from './CreditCardMinimumPaymentResults';
import {
  createDefaultInput,
  type CreditCardMinimumPaymentFieldErrors,
  type CreditCardMinimumPaymentInput,
  type CreditCardMinimumPaymentResult,
} from './types';
import { validateCreditCardMinimumPaymentInput } from './validation';

const FX_NOTE =
  'Statement balance, minimum payment, and monthly fixed payment each have their own currency and are normalized into the statement-balance currency before amortization. APR %, percentages, and dates are never converted.';

function inputsEqual(
  a: CreditCardMinimumPaymentInput,
  b: CreditCardMinimumPaymentInput
): boolean {
  return (
    a.statementBalance === b.statementBalance &&
    a.statementBalanceCurrency === b.statementBalanceCurrency &&
    a.dueDate === b.dueDate &&
    a.aprPercent === b.aprPercent &&
    a.changeCapitalization === b.changeCapitalization &&
    a.compounding === b.compounding &&
    a.minPaymentFloor === b.minPaymentFloor &&
    a.minPaymentFloorCurrency === b.minPaymentFloorCurrency &&
    a.minPaymentPercent === b.minPaymentPercent &&
    a.minPaymentMethod === b.minPaymentMethod &&
    a.monthlyFixPayment === b.monthlyFixPayment &&
    a.monthlyFixPaymentCurrency === b.monthlyFixPaymentCurrency
  );
}

type MoneyCurrencyField =
  | 'statementBalanceCurrency'
  | 'minPaymentFloorCurrency'
  | 'monthlyFixPaymentCurrency';

type MoneyAmountField =
  | 'statementBalance'
  | 'minPaymentFloor'
  | 'monthlyFixPayment';

const CURRENCY_AMOUNT: Record<MoneyCurrencyField, MoneyAmountField> = {
  statementBalanceCurrency: 'statementBalance',
  minPaymentFloorCurrency: 'minPaymentFloor',
  monthlyFixPaymentCurrency: 'monthlyFixPayment',
};

export function CreditCardMinimumPaymentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CreditCardMinimumPaymentInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CreditCardMinimumPaymentInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<CreditCardMinimumPaymentFieldErrors>({});
  const [result, setResult] =
    React.useState<CreditCardMinimumPaymentResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateCreditCardMinimumPaymentInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: CreditCardMinimumPaymentInput) => {
    const validation = validateCreditCardMinimumPaymentInput(next, rates);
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

      if (currencyField === 'statementBalanceCurrency') {
        const others: SupportedCurrency[] = [
          input.minPaymentFloorCurrency,
          input.monthlyFixPaymentCurrency,
        ];
        for (const other of others) {
          if (other !== next && !canConvertPair(other, next)) {
            setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
            return;
          }
        }
      } else if (
        next !== input.statementBalanceCurrency &&
        !canConvertPair(next, input.statementBalanceCurrency)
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
    const validation = validateCreditCardMinimumPaymentInput(fresh, rates);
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
  const balanceSymbol = getCurrencySymbol(input.statementBalanceCurrency);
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
        <CreditCardMinimumPaymentForm
          input={input}
          errors={errors}
          conversionError={conversionError}
          ratesWarning={ratesStatus.warning}
          onChange={apply}
          onBalanceCurrencyChange={handleMoneyCurrencyChange(
            'statementBalanceCurrency'
          )}
          onFloorCurrencyChange={handleMoneyCurrencyChange(
            'minPaymentFloorCurrency'
          )}
          onFixCurrencyChange={handleMoneyCurrencyChange(
            'monthlyFixPaymentCurrency'
          )}
        />

        <CreditCardMinimumPaymentResults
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
