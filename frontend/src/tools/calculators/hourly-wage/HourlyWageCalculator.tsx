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
import { HourlyWageForm } from './HourlyWageForm';
import {
  createDefaultInput,
  type HourlyWageFieldErrors,
  type HourlyWageInput,
  type HourlyWageResult,
} from './types';
import { validateHourlyWageInput } from './validation';

const FX_NOTE =
  'Hourly wage and each period result have independent currencies. Period math runs in the hourly-wage currency (5 working days/week, 52 paid weeks/year); results convert for display. Hours per week is never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: HourlyWageInput, b: HourlyWageInput): boolean {
  return (
    a.hourlyWage === b.hourlyWage &&
    a.hourlyWageCurrency === b.hourlyWageCurrency &&
    a.hoursPerWeek === b.hoursPerWeek &&
    a.perSecondCurrency === b.perSecondCurrency &&
    a.perMinuteCurrency === b.perMinuteCurrency &&
    a.dailyCurrency === b.dailyCurrency &&
    a.weeklyCurrency === b.weeklyCurrency &&
    a.biweeklyCurrency === b.biweeklyCurrency &&
    a.monthlyCurrency === b.monthlyCurrency &&
    a.annualCurrency === b.annualCurrency
  );
}

export function HourlyWageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<HourlyWageInput>(() => defaults);
  const [input, setInput] = React.useState<HourlyWageInput>(() => defaults);
  const [errors, setErrors] = React.useState<HourlyWageFieldErrors>({});
  const [result, setResult] = React.useState<HourlyWageResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: HourlyWageInput) => {
    const validation = validateHourlyWageInput(next, rates);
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

  const handleDisplayCurrencyChange =
    (
      key:
        | 'perSecondCurrency'
        | 'perMinuteCurrency'
        | 'dailyCurrency'
        | 'weeklyCurrency'
        | 'biweeklyCurrency'
        | 'monthlyCurrency'
        | 'annualCurrency'
    ) =>
    (next: SupportedCurrency) => {
      if (next === input[key]) return;
      if (!canConvertPair(input.hourlyWageCurrency, next)) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({ ...input, [key]: next });
    };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateHourlyWageInput(fresh, rates);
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
  const annualSymbol = getCurrencySymbol(
    result?.annualCurrency ?? input.annualCurrency
  );
  const weeklySymbol = getCurrencySymbol(
    result?.weeklyCurrency ?? input.weeklyCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Hourly: ${input.hourlyWage} ${input.hourlyWageCurrency}`,
        `Hours/week: ${input.hoursPerWeek}`,
        `Weekly: ${weeklySymbol}${result.formattedWeekly} ${result.weeklyCurrency}`,
        `Annual: ${annualSymbol}${result.formattedAnnual} ${result.annualCurrency}`,
        `Assumptions: 5 working days/week · 52 paid weeks/year`,
        `Formulas: /s=H/3600; /min=H/60; day=H×W/5; week=H×W; biweek=H×W×2; month=H×W×52/12; year=H×W×52`,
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
        <HourlyWageForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onHourlyWageCurrencyChange={handleHourlyWageCurrencyChange}
          onPerSecondCurrencyChange={handleDisplayCurrencyChange(
            'perSecondCurrency'
          )}
          onPerMinuteCurrencyChange={handleDisplayCurrencyChange(
            'perMinuteCurrency'
          )}
          onDailyCurrencyChange={handleDisplayCurrencyChange('dailyCurrency')}
          onWeeklyCurrencyChange={handleDisplayCurrencyChange('weeklyCurrency')}
          onBiweeklyCurrencyChange={handleDisplayCurrencyChange(
            'biweeklyCurrency'
          )}
          onMonthlyCurrencyChange={handleDisplayCurrencyChange(
            'monthlyCurrency'
          )}
          onAnnualCurrencyChange={handleDisplayCurrencyChange('annualCurrency')}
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
