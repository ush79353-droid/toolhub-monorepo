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
import { HoursPayForm } from './HoursPayForm';
import {
  createDefaultInput,
  type HoursPayFieldErrors,
  type HoursPayInput,
  type HoursPayResult,
  type HoursPaySourceField,
} from './types';
import { validateHoursPayInput } from './validation';

const FX_NOTE =
  'Each pay field and the hourly result has its own currency. Math runs in the last-edited pay currency; other amounts convert for display. Hours, days, and weeks are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: HoursPayInput, b: HoursPayInput): boolean {
  return (
    a.sourceField === b.sourceField &&
    a.dailyPay === b.dailyPay &&
    a.dailyPayCurrency === b.dailyPayCurrency &&
    a.weeklyPay === b.weeklyPay &&
    a.weeklyPayCurrency === b.weeklyPayCurrency &&
    a.monthlyPay === b.monthlyPay &&
    a.monthlyPayCurrency === b.monthlyPayCurrency &&
    a.annualPay === b.annualPay &&
    a.annualPayCurrency === b.annualPayCurrency &&
    a.hoursPerDay === b.hoursPerDay &&
    a.daysPerWeek === b.daysPerWeek &&
    a.weeksPerYear === b.weeksPerYear &&
    a.hourlyCurrency === b.hourlyCurrency &&
    a.payInfoOpen === b.payInfoOpen &&
    a.workingHoursOpen === b.workingHoursOpen
  );
}

function sourceCurrency(state: HoursPayInput): SupportedCurrency {
  if (state.sourceField === 'daily') return state.dailyPayCurrency;
  if (state.sourceField === 'weekly') return state.weeklyPayCurrency;
  if (state.sourceField === 'monthly') return state.monthlyPayCurrency;
  return state.annualPayCurrency;
}

export function HoursPayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<HoursPayInput>(() => defaults);
  const [input, setInput] = React.useState<HoursPayInput>(() => defaults);
  const [errors, setErrors] = React.useState<HoursPayFieldErrors>({});
  const [result, setResult] = React.useState<HoursPayResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: HoursPayInput) => {
    const validation = validateHoursPayInput(next, rates);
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

  const handlePayCurrencyChange = (
    field: HoursPaySourceField,
    next: SupportedCurrency
  ) => {
    const currencyKey =
      field === 'daily'
        ? 'dailyPayCurrency'
        : field === 'weekly'
          ? 'weeklyPayCurrency'
          : field === 'monthly'
            ? 'monthlyPayCurrency'
            : 'annualPayCurrency';
    const payKey =
      field === 'daily'
        ? 'dailyPay'
        : field === 'weekly'
          ? 'weeklyPay'
          : field === 'monthly'
            ? 'monthlyPay'
            : 'annualPay';

    if (input[currencyKey] === next) return;

    if (input.sourceField === field) {
      const converted = convertFieldAmount(
        input[payKey],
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
        [payKey]: converted.text,
      });
      return;
    }

    if (!canConvertPair(sourceCurrency(input), next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [currencyKey]: next });
  };

  const handleHourlyCurrencyChange = (next: SupportedCurrency) => {
    if (input.hourlyCurrency === next) return;
    if (!canConvertPair(sourceCurrency(input), next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, hourlyCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateHoursPayInput(fresh, rates);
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
        `Source: ${result.sourceField} pay`,
        `Daily: ${getCurrencySymbol(result.dailyPayCurrency)}${result.formattedDaily} ${result.dailyPayCurrency}`,
        `Weekly: ${getCurrencySymbol(result.weeklyPayCurrency)}${result.formattedWeekly} ${result.weeklyPayCurrency}`,
        `Monthly: ${getCurrencySymbol(result.monthlyPayCurrency)}${result.formattedMonthly} ${result.monthlyPayCurrency}`,
        `Annual: ${getCurrencySymbol(result.annualPayCurrency)}${result.formattedAnnual} ${result.annualPayCurrency}`,
        `Hours/day: ${input.hoursPerDay}`,
        `Days/week: ${input.daysPerWeek}`,
        `Weeks/year: ${input.weeksPerYear}`,
        `Hourly: ${getCurrencySymbol(result.hourlyCurrency)}${result.formattedHourly} ${result.hourlyCurrency}`,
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
        <HoursPayForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onPayCurrencyChange={handlePayCurrencyChange}
          onHourlyCurrencyChange={handleHourlyCurrencyChange}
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
