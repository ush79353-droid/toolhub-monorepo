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
import { CarInterestForm } from './CarInterestForm';
import {
  createDefaultInput,
  type CarInterestFieldErrors,
  type CarInterestInput,
  type CarInterestResult,
} from './types';
import { validateCarInterestInput } from './validation';

const FX_NOTE =
  'Car price, down payment, trade-in, loan amount, monthly payment, and total interest each have their own currency. Mixed inputs normalize into the loan-amount currency before interest math. Rate and term are never converted.';

function inputsEqual(a: CarInterestInput, b: CarInterestInput): boolean {
  return (
    a.carPrice === b.carPrice &&
    a.carPriceCurrency === b.carPriceCurrency &&
    a.downPayment === b.downPayment &&
    a.downPaymentCurrency === b.downPaymentCurrency &&
    a.tradeInValue === b.tradeInValue &&
    a.tradeInCurrency === b.tradeInCurrency &&
    a.loanAmountCurrency === b.loanAmountCurrency &&
    a.interestRatePercent === b.interestRatePercent &&
    a.termYears === b.termYears &&
    a.termMonths === b.termMonths &&
    a.monthlyPaymentCurrency === b.monthlyPaymentCurrency &&
    a.totalInterestCurrency === b.totalInterestCurrency
  );
}

export function CarInterestCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CarInterestInput>(() => defaults);
  const [input, setInput] = React.useState<CarInterestInput>(() => defaults);
  const [errors, setErrors] = React.useState<CarInterestFieldErrors>({});
  const [result, setResult] = React.useState<CarInterestResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CarInterestInput) => {
    setInput(next);
    const validation = validateCarInterestInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCarInterestInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Price of the car: ${getCurrencySymbol(input.carPriceCurrency)}${input.carPrice || '0'}`,
        `Down payment: ${getCurrencySymbol(input.downPaymentCurrency)}${input.downPayment || '0'}`,
        `Trade-in value: ${getCurrencySymbol(input.tradeInCurrency)}${input.tradeInValue || '0'}`,
        `Loan amount: ${getCurrencySymbol(input.loanAmountCurrency)}${result.formattedLoanAmount}`,
        `Interest rate: ${input.interestRatePercent}%`,
        `Loan term: ${input.termYears || '0'} yrs ${input.termMonths || '0'} mos (${result.paymentCount} payments)`,
        `Monthly payment: ${getCurrencySymbol(input.monthlyPaymentCurrency)}${result.formattedMonthlyPayment}`,
        `Total interest: ${getCurrencySymbol(input.totalInterestCurrency)}${result.formattedTotalInterest}`,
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
        <CarInterestForm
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
