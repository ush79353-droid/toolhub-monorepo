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
import { FutureSalaryForm } from './FutureSalaryForm';
import {
  createDefaultInput,
  type FutureSalaryFieldErrors,
  type FutureSalaryInput,
  type FutureSalaryResult,
} from './types';
import { validateFutureSalaryInput } from './validation';

const FX_NOTE =
  'Current salary, expected future salary, and real future salary each have their own currency. Growth math runs in the current-salary currency; results convert for display. Growth %, inflation %, and years are never FX-converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: FutureSalaryInput, b: FutureSalaryInput): boolean {
  return (
    a.currentSalary === b.currentSalary &&
    a.currentSalaryCurrency === b.currentSalaryCurrency &&
    a.salaryGrowthPercent === b.salaryGrowthPercent &&
    a.years === b.years &&
    a.futureSalaryCurrency === b.futureSalaryCurrency &&
    a.inflationPercent === b.inflationPercent &&
    a.realSalaryCurrency === b.realSalaryCurrency &&
    a.futureOpen === b.futureOpen &&
    a.realOpen === b.realOpen
  );
}

export function FutureSalaryCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FutureSalaryInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<FutureSalaryInput>(() => defaults);
  const [errors, setErrors] = React.useState<FutureSalaryFieldErrors>({});
  const [result, setResult] = React.useState<FutureSalaryResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: FutureSalaryInput) => {
    const validation = validateFutureSalaryInput(next, rates);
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

  const handleCurrentSalaryCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currentSalaryCurrency) return;
    const converted = convertFieldAmount(
      input.currentSalary,
      input.currentSalaryCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      currentSalaryCurrency: next,
      currentSalary: converted.text,
    });
  };

  const handleFutureSalaryCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.futureSalaryCurrency) return;
    if (!canConvertPair(input.currentSalaryCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, futureSalaryCurrency: next });
  };

  const handleRealSalaryCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.realSalaryCurrency) return;
    if (!canConvertPair(input.currentSalaryCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, realSalaryCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateFutureSalaryInput(fresh, rates);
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
        input.currentSalary.trim()
          ? `Current salary: ${getCurrencySymbol(input.currentSalaryCurrency)}${input.currentSalary} ${input.currentSalaryCurrency}`
          : null,
        input.salaryGrowthPercent.trim()
          ? `Average salary change: ${input.salaryGrowthPercent}%/yr`
          : null,
        input.years.trim() ? `Years: ${input.years}` : null,
        `Expected future salary: ${getCurrencySymbol(result.futureSalaryCurrency)}${result.formattedFutureSalary} ${result.futureSalaryCurrency}`,
        input.inflationPercent.trim()
          ? `Average inflation: ${input.inflationPercent}%/yr`
          : null,
        `Real future salary: ${getCurrencySymbol(result.realSalaryCurrency)}${result.formattedRealSalary} ${result.realSalaryCurrency}`,
        currencyNote,
      ]
        .filter(Boolean)
        .join('\n')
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
        <FutureSalaryForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrentSalaryCurrencyChange={handleCurrentSalaryCurrencyChange}
          onFutureSalaryCurrencyChange={handleFutureSalaryCurrencyChange}
          onRealSalaryCurrencyChange={handleRealSalaryCurrencyChange}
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
