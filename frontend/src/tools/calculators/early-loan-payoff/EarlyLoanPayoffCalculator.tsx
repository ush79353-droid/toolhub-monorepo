'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { EarlyLoanPayoffChart } from './EarlyLoanPayoffChart';
import { EarlyLoanPayoffForm } from './EarlyLoanPayoffForm';
import { EarlyLoanPayoffTable } from './EarlyLoanPayoffTable';
import {
  createDefaultInput,
  type EarlyLoanPayoffFieldErrors,
  type EarlyLoanPayoffInput,
  type EarlyLoanPayoffResult,
} from './types';
import { validateEarlyLoanPayoffInput } from './validation';

const FX_NOTE =
  'Loan balance and extra monthly payment each have their own currency. Extra payments are converted into the loan currency before amortization. Interest rate and term are never converted.';

export function EarlyLoanPayoffCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateEarlyLoanPayoffInput(defaults, rates);
  const [input, setInput] = React.useState<EarlyLoanPayoffInput>(() => defaults);
  const [errors, setErrors] = React.useState<EarlyLoanPayoffFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<EarlyLoanPayoffResult | null>(
    () => initial.result
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const apply = (next: EarlyLoanPayoffInput) => {
    setInput(next);
    const validation = validateEarlyLoanPayoffInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateEarlyLoanPayoffInput(fresh, rates);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const symbol = getCurrencySymbol(result?.currency ?? input.loanCurrency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Loan balance: ${getCurrencySymbol(input.loanCurrency)}${input.loanBalance}`,
        `Term: ${input.termYears} yrs ${input.termMonths} mos`,
        `Interest rate: ${input.interestRatePercent}% (${input.compoundingFrequency})`,
        `Extra monthly: ${getCurrencySymbol(input.extraPaymentCurrency)}${input.extraMonthlyPayment}`,
        `Monthly repayment: ${symbol}${result.formattedMonthlyRepayment}`,
        `Total repayment: ${symbol}${result.formattedTotalRepayment}`,
        `Interest: ${symbol}${result.formattedTotalInterest}`,
        result.hasExtraPayments
          ? `Interest savings: ${symbol}${result.formattedInterestSavings}; months saved: ${result.monthsSaved}`
          : 'No extra payments',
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
      <div className="flex flex-wrap items-start justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div className="min-w-0 flex-1 pr-2">
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? (
          <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EarlyLoanPayoffForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onReset={handleReset}
        />
        {result ? (
          <>
            <EarlyLoanPayoffChart points={result.chartPoints} currency={result.currency} />
            <EarlyLoanPayoffTable rows={result.yearlyRows} currency={result.currency} />
          </>
        ) : null}

            <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
</div>
    </section>
  );
}
