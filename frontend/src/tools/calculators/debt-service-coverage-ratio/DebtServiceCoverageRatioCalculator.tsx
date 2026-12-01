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
import { DebtServiceCoverageRatioForm } from './DebtServiceCoverageRatioForm';
import {
  createDefaultInput,
  type DebtServiceCoverageRatioFieldErrors,
  type DebtServiceCoverageRatioInput,
  type DebtServiceCoverageRatioResult,
} from './types';
import { validateDebtServiceCoverageRatioInput } from './validation';

const FX_NOTE =
  'Total loan, loan payment, and NOI each have their own currency. Amounts normalize into the total-loan currency, then into monthly periods, before DSCR. Changing a currency converts that amount so the ratio stays the same.';

function inputsEqual(
  a: DebtServiceCoverageRatioInput,
  b: DebtServiceCoverageRatioInput
): boolean {
  return (
    a.interestRatePercent === b.interestRatePercent &&
    a.term === b.term &&
    a.termUnit === b.termUnit &&
    a.totalLoan === b.totalLoan &&
    a.totalLoanCurrency === b.totalLoanCurrency &&
    a.loanPayment === b.loanPayment &&
    a.loanPaymentCurrency === b.loanPaymentCurrency &&
    a.loanPaymentFrequency === b.loanPaymentFrequency &&
    a.paymentSource === b.paymentSource &&
    a.noiSectionOpen === b.noiSectionOpen &&
    a.grossIncome === b.grossIncome &&
    a.grossIncomeCurrency === b.grossIncomeCurrency &&
    a.grossIncomeFrequency === b.grossIncomeFrequency &&
    a.expensesPercent === b.expensesPercent &&
    a.vacancyPercent === b.vacancyPercent &&
    a.noi === b.noi &&
    a.noiCurrency === b.noiCurrency &&
    a.noiFrequency === b.noiFrequency &&
    a.noiSource === b.noiSource
  );
}

export function DebtServiceCoverageRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateDebtServiceCoverageRatioInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<DebtServiceCoverageRatioInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<DebtServiceCoverageRatioInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<DebtServiceCoverageRatioFieldErrors>(() => initial.errors);
  const [result, setResult] =
    React.useState<DebtServiceCoverageRatioResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: DebtServiceCoverageRatioInput) => {
    setInput(next);
    const validation = validateDebtServiceCoverageRatioInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateDebtServiceCoverageRatioInput(fresh, rates);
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
        `Interest rate: ${input.interestRatePercent}%/yr`,
        `Term: ${input.term} ${input.termUnit}`,
        `Total loan: ${getCurrencySymbol(input.totalLoanCurrency)}${input.totalLoan}`,
        `Loan payment: ${getCurrencySymbol(input.loanPaymentCurrency)}${input.loanPayment} / ${input.loanPaymentFrequency}`,
        `NOI: ${getCurrencySymbol(input.noiCurrency)}${input.noi} / ${input.noiFrequency}`,
        `DSCR: ${result.formattedDscr}×`,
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
        <DebtServiceCoverageRatioForm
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
