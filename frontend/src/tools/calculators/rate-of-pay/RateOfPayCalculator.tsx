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
import {
  moneyAmountToInputString,
  parseMoneyInput,
} from '@/tools/shared/money-value';
import { RateOfPayForm } from './RateOfPayForm';
import {
  createDefaultInput,
  type RateOfPayFieldErrors,
  type RateOfPayInput,
  type RateOfPayResult,
  type RateOfPaySourceField,
} from './types';
import { validateRateOfPayInput } from './validation';

const FX_NOTE =
  'Each money field has its own currency. Wage math runs in the last-edited wage currency; other periods convert for display. Hours per week are never converted. Missing rates block conversion; stale rates warn but still convert.';

const CURRENCY_KEY: Record<
  RateOfPaySourceField,
  keyof Pick<
    RateOfPayInput,
    | 'hourlyCurrency'
    | 'dailyCurrency'
    | 'weeklyCurrency'
    | 'biweeklyCurrency'
    | 'monthlyCurrency'
    | 'annualCurrency'
  >
> = {
  hourly: 'hourlyCurrency',
  daily: 'dailyCurrency',
  weekly: 'weeklyCurrency',
  biweekly: 'biweeklyCurrency',
  monthly: 'monthlyCurrency',
  annual: 'annualCurrency',
};

function inputsEqual(a: RateOfPayInput, b: RateOfPayInput): boolean {
  return (
    a.hoursPerWeek === b.hoursPerWeek &&
    a.sourceField === b.sourceField &&
    a.hourly === b.hourly &&
    a.hourlyCurrency === b.hourlyCurrency &&
    a.daily === b.daily &&
    a.dailyCurrency === b.dailyCurrency &&
    a.weekly === b.weekly &&
    a.weeklyCurrency === b.weeklyCurrency &&
    a.biweekly === b.biweekly &&
    a.biweeklyCurrency === b.biweeklyCurrency &&
    a.monthly === b.monthly &&
    a.monthlyCurrency === b.monthlyCurrency &&
    a.annual === b.annual &&
    a.annualCurrency === b.annualCurrency
  );
}

export function RateOfPayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RateOfPayInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<RateOfPayInput>(() => defaults);
  const [errors, setErrors] = React.useState<RateOfPayFieldErrors>({});
  const [result, setResult] = React.useState<RateOfPayResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: RateOfPayInput) => {
    const validation = validateRateOfPayInput(next, rates);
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

  const handleWageCurrencyChange = (
    field: RateOfPaySourceField,
    next: SupportedCurrency
  ) => {
    const key = CURRENCY_KEY[field];
    const prev = input[key];
    if (prev === next) return;

    if (field === input.sourceField) {
      const converted = convertFieldAmount(input[field], prev, next);
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({
        ...input,
        [key]: next,
        [field]: converted.text,
      });
      return;
    }

    if (!canConvertPair(input[CURRENCY_KEY[input.sourceField]], next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [key]: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateRateOfPayInput(fresh, rates);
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
        `Hours/week: ${input.hoursPerWeek}`,
        `Authoritative: ${result.sourceField}`,
        `Hourly: ${getCurrencySymbol(result.hourlyCurrency)}${result.formattedHourly} ${result.hourlyCurrency}`,
        `Daily: ${getCurrencySymbol(result.dailyCurrency)}${result.formattedDaily} ${result.dailyCurrency}`,
        `Weekly: ${getCurrencySymbol(result.weeklyCurrency)}${result.formattedWeekly} ${result.weeklyCurrency}`,
        `Biweekly: ${getCurrencySymbol(result.biweeklyCurrency)}${result.formattedBiweekly} ${result.biweeklyCurrency}`,
        `Monthly: ${getCurrencySymbol(result.monthlyCurrency)}${result.formattedMonthly} ${result.monthlyCurrency}`,
        `Annual: ${getCurrencySymbol(result.annualCurrency)}${result.formattedAnnual} ${result.annualCurrency}`,
        `Assumptions: weekly = hourly×hours; annual = weekly×52; monthly = annual/12; biweekly = weekly×2; daily = weekly/5`,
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
        <RateOfPayForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onWageCurrencyChange={handleWageCurrencyChange}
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
