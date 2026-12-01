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
import { BillRateForm } from './BillRateForm';
import {
  createDefaultInput,
  type BillRateFieldErrors,
  type BillRateInput,
  type BillRateResult,
} from './types';
import { validateBillRateInput } from './validation';

const FX_NOTE =
  'Annual salary and bill rate each have their own currency. Bill-rate math runs in the annual-salary currency; the result converts for display. Capacity and multiplier are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: BillRateInput, b: BillRateInput): boolean {
  return (
    a.annualSalary === b.annualSalary &&
    a.annualSalaryCurrency === b.annualSalaryCurrency &&
    a.capacity === b.capacity &&
    a.multiplier === b.multiplier &&
    a.billRateCurrency === b.billRateCurrency
  );
}

export function BillRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BillRateInput>(() => defaults);
  const [input, setInput] = React.useState<BillRateInput>(() => defaults);
  const [errors, setErrors] = React.useState<BillRateFieldErrors>({});
  const [result, setResult] = React.useState<BillRateResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: BillRateInput) => {
    const validation = validateBillRateInput(next, rates);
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

  const handleAnnualSalaryCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.annualSalaryCurrency) return;
    const converted = convertFieldAmount(
      input.annualSalary,
      input.annualSalaryCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      annualSalaryCurrency: next,
      annualSalary: converted.text,
    });
  };

  const handleBillRateCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.billRateCurrency) return;
    if (!canConvertPair(input.annualSalaryCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, billRateCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateBillRateInput(fresh, rates);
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
  const salarySymbol = getCurrencySymbol(input.annualSalaryCurrency);
  const billSymbol = getCurrencySymbol(
    result?.billRateCurrency ?? input.billRateCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Annual salary: ${salarySymbol}${input.annualSalary} ${input.annualSalaryCurrency}`,
        `Capacity: ${input.capacity} hrs/yr`,
        `Multiplier: ${input.multiplier}`,
        `Bill rate: ${billSymbol}${result.formattedBillRate} ${result.billRateCurrency}/hr`,
        `Formulas: Base Hourly Cost = Salary / Capacity; Bill Rate = Base × Multiplier`,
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
        <BillRateForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onAnnualSalaryCurrencyChange={handleAnnualSalaryCurrencyChange}
          onBillRateCurrencyChange={handleBillRateCurrencyChange}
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
