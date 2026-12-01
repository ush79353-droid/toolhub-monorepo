'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { RepaymentForm } from './RepaymentForm';
import { RepaymentResults } from './RepaymentResults';
import {
  COMPOUND_OPTIONS,
  createDefaultInput,
  createEmptyInput,
  type RepaymentFieldErrors,
  type RepaymentInput,
  type RepaymentResult,
} from './types';
import { validateRepaymentInput } from './validation';

function inputsEqual(a: RepaymentInput, b: RepaymentInput): boolean {
  return (
    a.loanBalance === b.loanBalance &&
    a.annualInterestRate === b.annualInterestRate &&
    a.compounding === b.compounding &&
    a.paymentFrequency === b.paymentFrequency &&
    a.mode === b.mode &&
    a.years === b.years &&
    a.months === b.months &&
    a.fixedInstallment === b.fixedInstallment &&
    a.currency === b.currency
  );
}

export function RepaymentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RepaymentInput>(() => defaults);
  const [input, setInput] = React.useState<RepaymentInput>(() => defaults);
  const [errors, setErrors] = React.useState<RepaymentFieldErrors>({});
  const [result, setResult] = React.useState<RepaymentResult | null>(() =>
    validateRepaymentInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: RepaymentInput) => {
    const validation = validateRepaymentInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateRepaymentInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = result != null && !result.nonAmortizing;
  const compoundLabel =
    COMPOUND_OPTIONS.find((o) => o.value === input.compounding)?.label ??
    input.compounding;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Loan balance: ${symbol}${input.loanBalance}`,
        `Annual interest rate: ${input.annualInterestRate}%`,
        `Compounding: ${compoundLabel}`,
        `Payment frequency: ${result!.paymentFrequencyLabel}`,
        `Repayment method: ${result!.mode === 'fixed-term' ? 'Fixed time' : 'Fixed installment'}`,
        result!.mode === 'fixed-term'
          ? `Loan term: ${input.years} years ${input.months || '0'} months`
          : `Fixed installment: ${symbol}${input.fixedInstallment}`,
        `Periodic payment: ${symbol}${result!.formattedPayment}`,
        `Number of payments: ${result!.numberOfPayments}`,
        `Total repayment: ${symbol}${result!.formattedTotalRepayment}`,
        `Total interest: ${symbol}${result!.formattedTotalInterest}`,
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
            Fixed-term installments or fixed-payment payoff time.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RepaymentForm
          input={input}
          errors={errors}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <RepaymentResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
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
