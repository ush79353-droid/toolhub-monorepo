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
import { RmdForm } from './RmdForm';
import {
  createDefaultInput,
  type RmdFieldErrors,
  type RmdInput,
  type RmdResult,
} from './types';
import { validateRmdInput } from './validation';

const FX_NOTE =
  'Account balance and RMD each have their own currency. RMD math runs in the balance currency; the result converts for display. Age and life-expectancy factors never convert. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: RmdInput, b: RmdInput): boolean {
  return (
    a.spouseYoungerSoleBeneficiary === b.spouseYoungerSoleBeneficiary &&
    a.age === b.age &&
    a.accountBalance === b.accountBalance &&
    a.accountBalanceCurrency === b.accountBalanceCurrency &&
    a.rmdCurrency === b.rmdCurrency
  );
}

export function RmdCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RmdInput>(() => defaults);
  const [input, setInput] = React.useState<RmdInput>(() => defaults);
  const [errors, setErrors] = React.useState<RmdFieldErrors>({});
  const [result, setResult] = React.useState<RmdResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const apply = (next: RmdInput) => {
    const validation = validateRmdInput(next, rates);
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

  const handleBalanceCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.accountBalanceCurrency) return;
    const converted = convertFieldAmount(
      input.accountBalance,
      input.accountBalanceCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      accountBalanceCurrency: next,
      accountBalance: converted.text,
    });
  };

  const handleRmdCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.rmdCurrency) return;
    if (!canConvertPair(input.accountBalanceCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, rmdCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateRmdInput(fresh, rates);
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
  const rmdSymbol = getCurrencySymbol(result?.rmdCurrency ?? input.rmdCurrency);
  const balanceSymbol = getCurrencySymbol(input.accountBalanceCurrency);
  const summary =
    result && result.rmd !== null
      ? [
          `${metadata.title} | Omega Calculators`,
          `Age: ${result.age}`,
          `Life expectancy factor: ${result.formattedFactor} (IRS Uniform Lifetime Table 2022+)`,
          `Account balance: ${balanceSymbol}${input.accountBalance} ${input.accountBalanceCurrency}`,
          `RMD: ${rmdSymbol}${result.formattedRmd} ${result.rmdCurrency}`,
          `Formula: RMD = Balance ÷ Factor`,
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RmdForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onBalanceCurrencyChange={handleBalanceCurrencyChange}
          onRmdCurrencyChange={handleRmdCurrencyChange}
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
