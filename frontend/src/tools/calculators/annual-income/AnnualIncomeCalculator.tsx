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
import { AnnualIncomeForm } from './AnnualIncomeForm';
import {
  createDefaultInput,
  type AnnualIncomeFieldErrors,
  type AnnualIncomeInput,
  type AnnualIncomeResult,
} from './types';
import { validateAnnualIncomeInput } from './validation';

const FX_NOTE =
  'Hourly wage, annual income, net hourly, and net annual each have their own currency. Income math runs in the hourly-wage currency; results convert for display. Hours, weeks, and the flat tax percent are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: AnnualIncomeInput, b: AnnualIncomeInput): boolean {
  return (
    a.hoursPerWeek === b.hoursPerWeek &&
    a.weeksPerYear === b.weeksPerYear &&
    a.hourlyWage === b.hourlyWage &&
    a.hourlyWageCurrency === b.hourlyWageCurrency &&
    a.annualIncomeCurrency === b.annualIncomeCurrency &&
    a.taxPercent === b.taxPercent &&
    a.netHourlyCurrency === b.netHourlyCurrency &&
    a.netAnnualCurrency === b.netAnnualCurrency &&
    a.netOpen === b.netOpen
  );
}

export function AnnualIncomeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<AnnualIncomeInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<AnnualIncomeInput>(() => defaults);
  const [errors, setErrors] = React.useState<AnnualIncomeFieldErrors>({});
  const [result, setResult] = React.useState<AnnualIncomeResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  // Re-validate when FX snapshot arrives or refreshes (display currencies).
  React.useEffect(() => {
    const validation = validateAnnualIncomeInput(input, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    // ponytail: only rates identity; input edits go through apply()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- rates-driven resync
  }, [rates]);

  const apply = (next: AnnualIncomeInput) => {
    const validation = validateAnnualIncomeInput(next, rates);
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

  const handleHourlyWageCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.hourlyWageCurrency) return;
    const converted = convertFieldAmount(
      input.hourlyWage,
      input.hourlyWageCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      hourlyWageCurrency: next,
      hourlyWage: converted.text,
    });
  };

  const handleAnnualIncomeCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.annualIncomeCurrency) return;
    if (!canConvertPair(input.hourlyWageCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, annualIncomeCurrency: next });
  };

  const handleNetHourlyCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.netHourlyCurrency) return;
    if (!canConvertPair(input.hourlyWageCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, netHourlyCurrency: next });
  };

  const handleNetAnnualCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.netAnnualCurrency) return;
    if (!canConvertPair(input.hourlyWageCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, netAnnualCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateAnnualIncomeInput(fresh, rates);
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
  const wageSymbol = getCurrencySymbol(input.hourlyWageCurrency);
  const annualSymbol = getCurrencySymbol(
    result?.annualIncomeCurrency ?? input.annualIncomeCurrency
  );
  const netHourlySymbol = getCurrencySymbol(
    result?.netHourlyCurrency ?? input.netHourlyCurrency
  );
  const netAnnualSymbol = getCurrencySymbol(
    result?.netAnnualCurrency ?? input.netAnnualCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Hours/week: ${input.hoursPerWeek}`,
        `Weeks/year: ${input.weeksPerYear}`,
        `Hourly wage: ${wageSymbol}${input.hourlyWage} ${input.hourlyWageCurrency}`,
        `Annual income: ${annualSymbol}${result.formattedAnnualIncome} ${result.annualIncomeCurrency}`,
        `Flat tax: ${input.taxPercent}% (simplified estimate; not jurisdiction-specific)`,
        `Net hourly: ${netHourlySymbol}${result.formattedNetHourly} ${result.netHourlyCurrency}`,
        `Net annual: ${netAnnualSymbol}${result.formattedNetAnnual} ${result.netAnnualCurrency}`,
        `Formulas: Annual = Hourly × Hours × Weeks; Net Hourly = Hourly × (1−Tax/100); Net Annual = Annual × (1−Tax/100)`,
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
        <AnnualIncomeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onHourlyWageCurrencyChange={handleHourlyWageCurrencyChange}
          onAnnualIncomeCurrencyChange={handleAnnualIncomeCurrencyChange}
          onNetHourlyCurrencyChange={handleNetHourlyCurrencyChange}
          onNetAnnualCurrencyChange={handleNetAnnualCurrencyChange}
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
