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
import { LoanPaymentForm } from './LoanPaymentForm';
import {
  createDefaultInput,
  PAYMENT_FREQUENCY_OPTIONS,
  type LoanPaymentFieldErrors,
  type LoanPaymentInput,
  type LoanPaymentResult,
} from './types';
import { validateLoanPaymentInput } from './validation';

const FX_NOTE =
  'Loan amount, periodic payment, and loan payment total each have their own currency. Changing loan currency converts that amount; changing result currencies only re-expresses the money results. Rates, term, and installment counts are never converted.';

function inputsEqual(a: LoanPaymentInput, b: LoanPaymentInput): boolean {
  return (
    a.loanAmount === b.loanAmount &&
    a.loanCurrency === b.loanCurrency &&
    a.annualRatePercent === b.annualRatePercent &&
    a.termYears === b.termYears &&
    a.termMonths === b.termMonths &&
    a.paymentFrequency === b.paymentFrequency &&
    a.paymentCurrency === b.paymentCurrency &&
    a.totalCurrency === b.totalCurrency
  );
}

export function LoanPaymentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<LoanPaymentInput>(() => defaults);
  const [input, setInput] = React.useState<LoanPaymentInput>(() => defaults);
  const [errors, setErrors] = React.useState<LoanPaymentFieldErrors>({});
  const [result, setResult] = React.useState<LoanPaymentResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateLoanPaymentInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: LoanPaymentInput) => {
    const validation = validateLoanPaymentInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateLoanPaymentInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const loanSymbol = getCurrencySymbol(input.loanCurrency);
  const paymentSymbol = getCurrencySymbol(
    result?.paymentCurrency ?? input.paymentCurrency
  );
  const totalSymbol = getCurrencySymbol(result?.totalCurrency ?? input.totalCurrency);
  const frequencyLabel =
    PAYMENT_FREQUENCY_OPTIONS.find((o) => o.value === input.paymentFrequency)?.label ??
    input.paymentFrequency;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Loan amount: ${loanSymbol}${input.loanAmount}`,
        `Annual rate: ${input.annualRatePercent}%`,
        `Loan term: ${input.termYears} yrs ${input.termMonths} mos`,
        `Payment frequency: ${frequencyLabel}`,
        `Number of installments: ${result.formattedNumberOfInstallments}`,
        `Periodic interest rate: ${result.formattedPeriodicInterestRate}%`,
        `Periodic loan payment: ${paymentSymbol}${result.formattedPeriodicPayment}`,
        `Loan payment total: ${totalSymbol}${result.formattedLoanPaymentTotal}`,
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
        <LoanPaymentForm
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
