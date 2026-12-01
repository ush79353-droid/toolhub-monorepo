'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { HelocForm } from './HelocForm';
import { HelocResults } from './HelocResults';
import {
  createDefaultInput,
  createEmptyInput,
  type HelocFieldErrors,
  type HelocInput,
  type HelocResult,
} from './types';
import { validateHelocInput } from './validation';

function inputsEqual(a: HelocInput, b: HelocInput): boolean {
  return (
    a.currentBalance === b.currentBalance &&
    a.drawPeriodYears === b.drawPeriodYears &&
    a.repaymentTermYears === b.repaymentTermYears &&
    a.initialInterestRate === b.initialInterestRate &&
    a.upfrontFeePercent === b.upfrontFeePercent &&
    a.upfrontFeeFixed === b.upfrontFeeFixed &&
    a.annualFee === b.annualFee &&
    a.adjustmentType === b.adjustmentType &&
    a.expectedRateAdjustment === b.expectedRateAdjustment &&
    a.firstAdjustmentAfterYears === b.firstAdjustmentAfterYears &&
    a.adjustmentIntervalMonths === b.adjustmentIntervalMonths &&
    a.maximumInterestRate === b.maximumInterestRate &&
    a.currency === b.currency
  );
}

export function HelocCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateHelocInput(defaults);
  const [baseline, setBaseline] = React.useState<HelocInput>(() => defaults);
  const [input, setInput] = React.useState<HelocInput>(() => defaults);
  const [errors, setErrors] = React.useState<HelocFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<HelocResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: HelocInput) => {
    const validation = validateHelocInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateHelocInput(fresh);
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
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `HELOC Balance: ${symbol}${result.formattedInitialPrincipal}`,
        `Draw Period: ${input.drawPeriodYears} years`,
        `Repayment Term: ${input.repaymentTermYears} years`,
        `Initial Interest Rate: ${input.initialInterestRate}%`,
        `Rate model: ${
          input.adjustmentType === 'none'
            ? 'fixed (no adjustment)'
            : 'adjustable projection (assumption, not a forecast)'
        }`,
        `Initial Draw Payment: ${symbol}${result.formattedInitialDrawPayment}/month`,
        `Initial Repayment Payment: ${symbol}${result.formattedInitialRepaymentPayment}/month`,
        `Upfront Fees: ${symbol}${result.formattedUpfrontFees}`,
        `Annual Fees (term): ${symbol}${result.formattedRecurringFees}`,
        `Total Interest: ${symbol}${result.formattedTotalInterest}`,
        `Total Cash Outflow: ${symbol}${result.formattedTotalCashOutflow}`,
        `View calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/heloc-calculator'}`,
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
 Interest-only draw period, then amortizing repayment, with optional
            rate-adjustment projections and fees.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HelocForm
          input={input}
          errors={errors}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <HelocResults
          result={result}
          drawPeriodYears={input.drawPeriodYears}
          repaymentTermYears={input.repaymentTermYears}
          initialInterestRate={input.initialInterestRate}
        />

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
