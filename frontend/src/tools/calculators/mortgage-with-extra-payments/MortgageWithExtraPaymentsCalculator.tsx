'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  CURRENCY_CONVERSION_STALE_NOTE,
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { MortgageWithExtraPaymentsForm } from './MortgageWithExtraPaymentsForm';
import { MortgageWithExtraPaymentsResults } from './MortgageWithExtraPaymentsResults';
import {
  createDefaultInput,
  type MortgageWithExtraPaymentsFieldErrors,
  type MortgageWithExtraPaymentsInput,
  type MortgageWithExtraPaymentsResult,
} from './types';
import { validateMortgageWithExtraPaymentsInput } from './validation';

const FX_NOTE =
  'Mortgage amount, periodic extra, and lump-sum each have their own currency. Extras convert into the mortgage currency before amortization; rates, term, and dates are never converted.';

function inputsEqual(
  a: MortgageWithExtraPaymentsInput,
  b: MortgageWithExtraPaymentsInput
): boolean {
  return (
    a.mortgageAmount === b.mortgageAmount &&
    a.mortgageCurrency === b.mortgageCurrency &&
    a.interestRatePercent === b.interestRatePercent &&
    a.loanTerm === b.loanTerm &&
    a.termUnit === b.termUnit &&
    a.interestMethod === b.interestMethod &&
    a.dueDate === b.dueDate &&
    a.paymentFrequency === b.paymentFrequency &&
    a.periodicExtra === b.periodicExtra &&
    a.periodicCurrency === b.periodicCurrency &&
    a.periodicStartDate === b.periodicStartDate &&
    a.lumpSum === b.lumpSum &&
    a.lumpSumCurrency === b.lumpSumCurrency &&
    a.lumpSumDate === b.lumpSumDate
  );
}

export function MortgageWithExtraPaymentsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateMortgageWithExtraPaymentsInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<MortgageWithExtraPaymentsInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MortgageWithExtraPaymentsInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<MortgageWithExtraPaymentsFieldErrors>(() => initial.errors);
  const [result, setResult] =
    React.useState<MortgageWithExtraPaymentsResult | null>(
      () => initial.result
    );
  const [shared, setShared] = React.useState(false);

  const apply = (next: MortgageWithExtraPaymentsInput) => {
    const validation = validateMortgageWithExtraPaymentsInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMortgageWithExtraPaymentsInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = !ratesStatus.available
    ? CURRENCY_CONVERSION_UNAVAILABLE_NOTE
    : ratesStatus.isStale
      ? `${FX_NOTE} ${CURRENCY_CONVERSION_STALE_NOTE}`
      : FX_NOTE;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Original: ${result.original.formattedPayment} · ${result.original.freqLabel} · ${result.original.formattedTerm} · interest ${result.original.formattedInterest}`,
        `With extra: ${result.withExtra.formattedPayment} · ${result.withExtra.freqLabel} · ${result.withExtra.formattedTerm} · interest ${result.withExtra.formattedInterest}`,
        `Saved term: ${result.difference.formattedTerm}`,
        currencyNote,
      ].join('\n')
    : '';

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
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            {currencyNote}
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MortgageWithExtraPaymentsForm
          input={input}
          errors={errors}
          onChange={apply}
        />
        <MortgageWithExtraPaymentsResults result={result} />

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
