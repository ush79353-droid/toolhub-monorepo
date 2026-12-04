'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { type SupportedCurrency } from '@/tools/shared/currency';
import { formatResultSummary, parseExpenseAmount } from './calculation';
import { BabyCostForm } from './BabyCostForm';
import { BabyCostResults } from './BabyCostResults';
import {
  createBlankInput,
  createEmptyInput,
  type BabyCostFieldErrors,
  type BabyCostInput,
  type BabyCostResult,
} from './types';
import { evaluateBabyCost } from './validation';

function inputsEqual(a: BabyCostInput, b: BabyCostInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CostOfHavingABabyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const ratesSnap = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();

  const evaluate = (next: BabyCostInput) =>
    evaluateBabyCost(next, ratesSnap.rates, ratesSnap.available);

  const initial = createEmptyInput();
  const initialEval = evaluate(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<BabyCostFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<BabyCostResult | null>(
    () => initialEval.result
  );
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const commit = (next: BabyCostInput) => {
    const evaluation = evaluate(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  React.useEffect(() => {
    const evaluation = evaluate(input);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    // Re-run when rates become available
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional rates dependency
  }, [ratesSnap.available, ratesSnap.fetchedAt]);

  const handleLineCurrencyChange = (
    fieldId: string,
    currency: SupportedCurrency
  ) => {
    const line = input.expenses[fieldId];
    if (!line || line.currency === currency) return;
    setConversionError(null);

    const parsed = parseExpenseAmount(line.amount);
    let nextAmount = line.amount;

    if (parsed != null && parsed !== 0) {
      if (!ratesSnap.available) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      const converted = convertCurrency({
        amount: parsed,
        from: line.currency,
        to: currency,
        rates: ratesSnap.rates,
      });
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      nextAmount = String(
        Math.round(converted.amount * 100) / 100
      );
    }

    commit({
      ...input,
      expenses: {
        ...input.expenses,
        [fieldId]: { amount: nextAmount, currency },
      },
    });
  };

  const handleDisplayCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.displayCurrency) return;
    setConversionError(null);
    commit({ ...input, displayCurrency: currency });
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setConversionError(null);
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluate(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setConversionError(null);
    setInput(blank);
    setBaseline(blank);
    const evaluation = evaluate(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';

  const ratesWarning =
    conversionError ??
    ratesStatus.warning ??
    result?.conversionWarning ??
    null;

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Cost of Having a Baby Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Nursery · feeding · bath · transport · other
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BabyCostForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          onLineCurrencyChange={handleLineCurrencyChange}
          onDisplayCurrencyChange={handleDisplayCurrencyChange}
        />
        <BabyCostResults result={result} ratesWarning={ratesWarning} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
