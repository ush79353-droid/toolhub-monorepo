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
import { formatCurrencyLabel, formatTermLabel } from './calculation';
import { DeferredPaymentLoanForm } from './DeferredPaymentLoanForm';
import {
  createDefaultInput,
  type DeferredPaymentLoanFieldErrors,
  type DeferredPaymentLoanInput,
  type DeferredPaymentLoanResult,
} from './types';
import { validateDeferredPaymentLoanInput } from './validation';

const FX_NOTE =
  'Loan amount and original monthly payment each have their own currency. Changing loan currency converts the principal; changing payment currency converts an entered payment or re-expresses the calculated payment. Rates, dates, and durations are never converted.';

function inputsEqual(a: DeferredPaymentLoanInput, b: DeferredPaymentLoanInput): boolean {
  return (
    a.estimationMode === b.estimationMode &&
    a.loanAmount === b.loanAmount &&
    a.loanCurrency === b.loanCurrency &&
    a.balanceDate === b.balanceDate &&
    a.termYears === b.termYears &&
    a.termMonths === b.termMonths &&
    a.interestRatePercent === b.interestRatePercent &&
    a.compoundingFrequency === b.compoundingFrequency &&
    a.originalMonthlyPayment === b.originalMonthlyPayment &&
    a.paymentCurrency === b.paymentCurrency &&
    a.interestTreatment === b.interestTreatment &&
    a.repaymentType === b.repaymentType &&
    a.defermentFrom === b.defermentFrom &&
    a.deferredMonths === b.deferredMonths
  );
}

export function DeferredPaymentLoanCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DeferredPaymentLoanInput>(() => defaults);
  const [input, setInput] = React.useState<DeferredPaymentLoanInput>(() => defaults);
  const [errors, setErrors] = React.useState<DeferredPaymentLoanFieldErrors>({});
  const [result, setResult] = React.useState<DeferredPaymentLoanResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateDeferredPaymentLoanInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: DeferredPaymentLoanInput) => {
    const validation = validateDeferredPaymentLoanInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateDeferredPaymentLoanInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const loanSymbol = getCurrencySymbol(input.loanCurrency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Loan amount: ${loanSymbol}${input.loanAmount}`,
        `Interest rate: ${input.interestRatePercent}% (${input.compoundingFrequency})`,
        `Deferred: ${input.deferredMonths} months (${input.interestTreatment}, ${input.repaymentType})`,
        `Balance after deferment: ${formatCurrencyLabel(result.balanceAfterDeferment, result.loanCurrency)}`,
        `Monthly w/o def.: ${formatCurrencyLabel(result.without.monthlyPayment, result.loanCurrency)}`,
        `Monthly with deferment: ${formatCurrencyLabel(result.withDefer.monthlyPayment, result.loanCurrency)}`,
        `Term w/o def.: ${formatTermLabel(result.without.termMonths)}`,
        `Post-deferment term: ${formatTermLabel(result.withDefer.termMonths)}`,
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
        <DeferredPaymentLoanForm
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
