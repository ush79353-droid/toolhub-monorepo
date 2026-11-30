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
import { AccountingProfitForm } from './AccountingProfitForm';
import {
  createDefaultInput,
  type AccountingProfitFieldErrors,
  type AccountingProfitInput,
  type AccountingProfitResult,
} from './types';
import { validateAccountingProfitInput } from './validation';

const FX_NOTE =
  'Revenue, each expense, total explicit costs, and accounting profit each have their own currency. Math normalizes amounts into the total-revenue currency; results convert for display. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: AccountingProfitInput,
  b: AccountingProfitInput
): boolean {
  return (
    a.totalRevenue === b.totalRevenue &&
    a.totalRevenueCurrency === b.totalRevenueCurrency &&
    a.operationExpenses === b.operationExpenses &&
    a.operationExpensesCurrency === b.operationExpensesCurrency &&
    a.interest === b.interest &&
    a.interestCurrency === b.interestCurrency &&
    a.depreciation === b.depreciation &&
    a.depreciationCurrency === b.depreciationCurrency &&
    a.taxes === b.taxes &&
    a.taxesCurrency === b.taxesCurrency &&
    a.totalExplicitCostsCurrency === b.totalExplicitCostsCurrency &&
    a.accountingProfitCurrency === b.accountingProfitCurrency
  );
}

export function AccountingProfitCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<AccountingProfitInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<AccountingProfitInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<AccountingProfitFieldErrors>({});
  const [result, setResult] = React.useState<AccountingProfitResult | null>(
    () => validateAccountingProfitInput(defaults, rates).result
  );
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: AccountingProfitInput) => {
    const validation = validateAccountingProfitInput(next, rates);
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

  const convertFieldAmount = (
    raw: string,
    from: SupportedCurrency,
    to: SupportedCurrency
  ): { ok: true; text: string } | { ok: false } => {
    if (from === to) return { ok: true, text: raw };
    const amount = parseMoneyInput(raw);
    if (!Number.isFinite(amount)) return { ok: true, text: raw };
    if (!canConvertPair(from, to)) return { ok: false };
    const converted = convertCurrency({
      amount,
      from,
      to,
      rates: rates.rates,
    });
    if (!converted.ok) return { ok: false };
    return { ok: true, text: moneyAmountToInputString(converted.amount) };
  };

  const handleInputCurrencyChange = (
    field:
      | 'totalRevenue'
      | 'operationExpenses'
      | 'interest'
      | 'depreciation'
      | 'taxes',
    currencyKey:
      | 'totalRevenueCurrency'
      | 'operationExpensesCurrency'
      | 'interestCurrency'
      | 'depreciationCurrency'
      | 'taxesCurrency',
    next: SupportedCurrency
  ) => {
    if (next === input[currencyKey]) return;
    const converted = convertFieldAmount(
      input[field],
      input[currencyKey],
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      [currencyKey]: next,
      [field]: converted.text,
    });
  };

  const handleDisplayCurrencyChange = (
    key: 'totalExplicitCostsCurrency' | 'accountingProfitCurrency',
    next: SupportedCurrency
  ) => {
    if (next === input[key]) return;
    if (!canConvertPair(input.totalRevenueCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [key]: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateAccountingProfitInput(fresh, rates);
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
        `Total revenue: ${getCurrencySymbol(input.totalRevenueCurrency)}${input.totalRevenue} ${input.totalRevenueCurrency}`,
        `Operation expenses: ${getCurrencySymbol(input.operationExpensesCurrency)}${input.operationExpenses} ${input.operationExpensesCurrency}`,
        `Interest: ${getCurrencySymbol(input.interestCurrency)}${input.interest} ${input.interestCurrency}`,
        `Depreciation: ${getCurrencySymbol(input.depreciationCurrency)}${input.depreciation} ${input.depreciationCurrency}`,
        `Taxes: ${getCurrencySymbol(input.taxesCurrency)}${input.taxes} ${input.taxesCurrency}`,
        `Total explicit costs: ${getCurrencySymbol(result.totalExplicitCostsCurrency)}${result.formattedTotalExplicitCosts} ${result.totalExplicitCostsCurrency}`,
        `Accounting profit: ${getCurrencySymbol(result.accountingProfitCurrency)}${result.formattedAccountingProfit} ${result.accountingProfitCurrency}`,
        `Formulas: Explicit costs = OpEx + Interest + Depreciation + Taxes; Profit = Revenue − Explicit costs`,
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
        <AccountingProfitForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onTotalRevenueCurrencyChange={(next) =>
            handleInputCurrencyChange(
              'totalRevenue',
              'totalRevenueCurrency',
              next
            )
          }
          onOperationExpensesCurrencyChange={(next) =>
            handleInputCurrencyChange(
              'operationExpenses',
              'operationExpensesCurrency',
              next
            )
          }
          onInterestCurrencyChange={(next) =>
            handleInputCurrencyChange('interest', 'interestCurrency', next)
          }
          onDepreciationCurrencyChange={(next) =>
            handleInputCurrencyChange(
              'depreciation',
              'depreciationCurrency',
              next
            )
          }
          onTaxesCurrencyChange={(next) =>
            handleInputCurrencyChange('taxes', 'taxesCurrency', next)
          }
          onTotalExplicitCostsCurrencyChange={(next) =>
            handleDisplayCurrencyChange('totalExplicitCostsCurrency', next)
          }
          onAccountingProfitCurrencyChange={(next) =>
            handleDisplayCurrencyChange('accountingProfitCurrency', next)
          }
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
