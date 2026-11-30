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
import { SalaryInflationForm } from './SalaryInflationForm';
import {
  createDefaultInput,
  type SalaryInflationFieldErrors,
  type SalaryInflationInput,
  type SalaryInflationResult,
} from './types';
import { validateSalaryInflationInput } from './validation';

const FX_NOTE =
  'Reference salary, current salary, inflation-adjusted salary, and gain/loss each have their own currency. Comparison math runs in the reference-salary currency; results convert for display. Inflation % is never FX-converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: SalaryInflationInput,
  b: SalaryInflationInput
): boolean {
  return (
    a.referenceSalary === b.referenceSalary &&
    a.referenceSalaryCurrency === b.referenceSalaryCurrency &&
    a.inflationPercent === b.inflationPercent &&
    a.adjustedSalaryCurrency === b.adjustedSalaryCurrency &&
    a.currentSalary === b.currentSalary &&
    a.currentSalaryCurrency === b.currentSalaryCurrency &&
    a.gainLossCurrency === b.gainLossCurrency
  );
}

export function SalaryInflationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<SalaryInflationInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<SalaryInflationInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<SalaryInflationFieldErrors>({});
  const [result, setResult] = React.useState<SalaryInflationResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: SalaryInflationInput) => {
    const validation = validateSalaryInflationInput(next, rates);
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

  const handleReferenceSalaryCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.referenceSalaryCurrency) return;
    const converted = convertFieldAmount(
      input.referenceSalary,
      input.referenceSalaryCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    // Current salary stays in its own currency; validation normalizes it.
    if (
      input.currentSalaryCurrency !== next &&
      !canConvertPair(input.currentSalaryCurrency, next)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      referenceSalaryCurrency: next,
      referenceSalary: converted.text,
    });
  };

  const handleAdjustedSalaryCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.adjustedSalaryCurrency) return;
    if (!canConvertPair(input.referenceSalaryCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, adjustedSalaryCurrency: next });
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
    if (
      next !== input.referenceSalaryCurrency &&
      !canConvertPair(next, input.referenceSalaryCurrency)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      currentSalaryCurrency: next,
      currentSalary: converted.text,
    });
  };

  const handleGainLossCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.gainLossCurrency) return;
    if (!canConvertPair(input.referenceSalaryCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, gainLossCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateSalaryInflationInput(fresh, rates);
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
        input.referenceSalary.trim()
          ? `Reference salary: ${getCurrencySymbol(input.referenceSalaryCurrency)}${input.referenceSalary} ${input.referenceSalaryCurrency}`
          : null,
        input.inflationPercent.trim()
          ? `Inflation rate: ${input.inflationPercent}% (single period)`
          : null,
        `Inflation-adjusted salary: ${getCurrencySymbol(result.adjustedSalaryCurrency)}${result.formattedAdjustedSalary} ${result.adjustedSalaryCurrency}`,
        input.currentSalary.trim()
          ? `Current salary: ${getCurrencySymbol(input.currentSalaryCurrency)}${input.currentSalary} ${input.currentSalaryCurrency}`
          : null,
        `Gain or loss: ${getCurrencySymbol(result.gainLossCurrency)}${result.formattedGainLoss} ${result.gainLossCurrency}`,
        'Formulas: Adjusted = Ref × (1 + i/100); Gain/Loss = Current − Adjusted',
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
        <SalaryInflationForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onReferenceSalaryCurrencyChange={handleReferenceSalaryCurrencyChange}
          onAdjustedSalaryCurrencyChange={handleAdjustedSalaryCurrencyChange}
          onCurrentSalaryCurrencyChange={handleCurrentSalaryCurrencyChange}
          onGainLossCurrencyChange={handleGainLossCurrencyChange}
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
