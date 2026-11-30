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
import { SavingsGoalForm } from './SavingsGoalForm';
import { SavingsGoalResults } from './SavingsGoalResults';
import {
  createDefaultInput,
  type SavingsGoalFieldErrors,
  type SavingsGoalInput,
  type SavingsGoalResult,
} from './types';
import { validateSavingsGoalInput } from './validation';

const FX_NOTE =
  'Goal and starting savings each have their own currency and are normalized into the goal currency before formulas run. Ages, years, interest, inflation, and growth percents are never converted.';

function inputsEqual(a: SavingsGoalInput, b: SavingsGoalInput): boolean {
  return (
    a.goalAmount === b.goalAmount &&
    a.goalCurrency === b.goalCurrency &&
    a.horizonMode === b.horizonMode &&
    a.currentAge === b.currentAge &&
    a.targetAge === b.targetAge &&
    a.yearsUntilGoal === b.yearsUntilGoal &&
    a.startingSavings === b.startingSavings &&
    a.startingCurrency === b.startingCurrency &&
    a.interestRatePercent === b.interestRatePercent &&
    a.compounding === b.compounding &&
    a.inflationRatePercent === b.inflationRatePercent &&
    a.contributionFrequency === b.contributionFrequency &&
    a.contributionTiming === b.contributionTiming &&
    a.annualGrowthPercent === b.annualGrowthPercent &&
    a.periodicGrowthPercent === b.periodicGrowthPercent
  );
}

export function SavingsGoalCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<SavingsGoalInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<SavingsGoalInput>(() => defaults);
  const [errors, setErrors] = React.useState<SavingsGoalFieldErrors>({});
  const [result, setResult] = React.useState<SavingsGoalResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateSavingsGoalInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: SavingsGoalInput) => {
    const validation = validateSavingsGoalInput(next, rates);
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

  const handleGoalCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.goalCurrency) return;

    const goalAmount = parseMoneyInput(input.goalAmount);
    const hasGoal = Number.isFinite(goalAmount);

    if (!hasGoal) {
      if (
        input.startingCurrency !== next &&
        !canConvertPair(input.startingCurrency, next)
      ) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({ ...input, goalCurrency: next });
      return;
    }

    if (!canConvertPair(input.goalCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    if (
      input.startingCurrency !== next &&
      !canConvertPair(input.startingCurrency, next)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    const converted = convertCurrency({
      amount: goalAmount,
      from: input.goalCurrency,
      to: next,
      rates: rates.rates,
    });
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    apply({
      ...input,
      goalCurrency: next,
      goalAmount: moneyAmountToInputString(converted.amount),
    });
  };

  const handleStartingCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.startingCurrency) return;

    const startingAmount = parseMoneyInput(input.startingSavings);
    const hasStarting = Number.isFinite(startingAmount);

    if (!hasStarting) {
      if (
        next !== input.goalCurrency &&
        !canConvertPair(next, input.goalCurrency)
      ) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({ ...input, startingCurrency: next });
      return;
    }

    if (!canConvertPair(input.startingCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    if (
      next !== input.goalCurrency &&
      !canConvertPair(next, input.goalCurrency)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    const converted = convertCurrency({
      amount: startingAmount,
      from: input.startingCurrency,
      to: next,
      rates: rates.rates,
    });
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    apply({
      ...input,
      startingCurrency: next,
      startingSavings: moneyAmountToInputString(converted.amount),
    });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateSavingsGoalInput(fresh, rates);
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
  const goalSymbol = getCurrencySymbol(input.goalCurrency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.summary,
        result.breakdown,
        `Goal currency: ${goalSymbol}`,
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
        <SavingsGoalForm
          input={input}
          errors={errors}
          conversionError={conversionError}
          ratesWarning={ratesStatus.warning}
          onChange={apply}
          onGoalCurrencyChange={handleGoalCurrencyChange}
          onStartingCurrencyChange={handleStartingCurrencyChange}
        />

        <SavingsGoalResults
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
