'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { InterestPerDayForm } from './InterestPerDayForm';
import {
  createDefaultInput,
  type InterestPerDayFieldErrors,
  type InterestPerDayInput,
  type InterestPerDayResult,
} from './types';
import { validateInterestPerDayInput } from './validation';

const FX_NOTE =
  'Loan balance and interest per day each have their own currency. Changing loan currency converts that amount; changing result currency only re-expresses daily interest. Percentage rates are never converted.';

function inputsEqual(a: InterestPerDayInput, b: InterestPerDayInput): boolean {
  return (
    a.loanBalance === b.loanBalance &&
    a.loanBalanceCurrency === b.loanBalanceCurrency &&
    a.annualInterestRatePercent === b.annualInterestRatePercent &&
    a.annualRateUnit === b.annualRateUnit &&
    a.interestPerDayCurrency === b.interestPerDayCurrency &&
    a.dailyRateUnit === b.dailyRateUnit
  );
}

export function InterestPerDayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<InterestPerDayInput>(() => defaults);
  const [input, setInput] = React.useState<InterestPerDayInput>(() => defaults);
  const [errors, setErrors] = React.useState<InterestPerDayFieldErrors>({});
  const [result, setResult] = React.useState<InterestPerDayResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateInterestPerDayInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: InterestPerDayInput) => {
    const validation = validateInterestPerDayInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateInterestPerDayInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const loanSymbol = getCurrencySymbol(input.loanBalanceCurrency);
  const resultSymbol = getCurrencySymbol(
    result?.interestPerDayCurrency ?? input.interestPerDayCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Loan balance: ${loanSymbol}${input.loanBalance}`,
        `Annual interest rate: ${input.annualInterestRatePercent}%`,
        `Interest per day: ${resultSymbol}${result.formattedInterestPerDay}`,
        `Interest rate per day: ${result.formattedInterestRatePerDay}%`,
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
        <InterestPerDayForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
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
