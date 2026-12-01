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
import { LeaseForm } from './LeaseForm';
import {
  createDefaultInput,
  inputsEqual,
  type LeaseFieldErrors,
  type LeaseInput,
  type LeaseResult,
} from './types';
import { validateLeaseInput } from './validation';

const LEASE_CURRENCY_NOTE =
  'Product value, residual amount, down payment, and each result use independent currencies. Amounts are normalized into the product currency before calculation. Term, interest rate, and residual percent are never converted.';

export function LeaseCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateLeaseInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<LeaseInput>(() => defaults);
  const [input, setInput] = React.useState<LeaseInput>(() => defaults);
  const [errors, setErrors] = React.useState<LeaseFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<LeaseResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: LeaseInput) => {
    setInput(next);
    const validation = validateLeaseInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateLeaseInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const currencyNote = ratesStatus.available
    ? LEASE_CURRENCY_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const dirty = !inputsEqual(input, baseline);
  const productSymbol = getCurrencySymbol(input.productCurrency);
  const termLabel = input.termUnit === 'yrs' ? 'yrs' : 'mos';
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Product value: ${productSymbol}${input.productValue || '0'}`,
        `Residual: ${input.residualAmount || '0'} ${input.residualCurrency} (${input.residualPercent || '0'}%)`,
        `Lease term: ${input.leaseTerm} ${termLabel}`,
        `Interest rate: ${input.annualInterestRatePercent}%/yr`,
        input.includeDownPayment
          ? `Down payment: ${getCurrencySymbol(input.downPaymentCurrency)}${input.downPayment || '0'}`
          : 'Down payment: none',
        `Monthly payment: ${getCurrencySymbol(result.monthlyPaymentCurrency)}${result.formattedMonthlyPayment}`,
        `Total payments: ${getCurrencySymbol(result.totalPaymentsCurrency)}${result.formattedTotalPayments}`,
        `Total interest: ${getCurrencySymbol(result.totalInterestCurrency)}${result.formattedTotalInterest}`,
        `Total cost to own: ${getCurrencySymbol(result.totalCostCurrency)}${result.formattedTotalCostToOwn}`,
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
            Fixed-rate lease · residual buyout · independent FX on money fields
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-muted-foreground">{currencyNote}</p>

        <LeaseForm input={input} errors={errors} result={result} onChange={apply} />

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
