'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { BalloonPaymentForm } from './BalloonPaymentForm';
import {
  createDefaultInput,
  type BalloonPaymentFieldErrors,
  type BalloonPaymentInput,
  type BalloonPaymentResult,
} from './types';
import { validateBalloonPaymentInput } from './validation';

const FX_NOTE =
  'Changing the loan currency converts the loan amount using stored exchange rates, then recalculates. Interest rate and durations are never converted.';

function inputsEqual(a: BalloonPaymentInput, b: BalloonPaymentInput): boolean {
  return (
    a.loanAmount === b.loanAmount &&
    a.currency === b.currency &&
    a.amortYears === b.amortYears &&
    a.amortMonths === b.amortMonths &&
    a.balloonAfter === b.balloonAfter &&
    a.balloonAfterUnit === b.balloonAfterUnit &&
    a.interestRatePercent === b.interestRatePercent &&
    a.compoundingMethod === b.compoundingMethod
  );
}

export function BalloonPaymentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BalloonPaymentInput>(() => defaults);
  const [input, setInput] = React.useState<BalloonPaymentInput>(() => defaults);
  const [errors, setErrors] = React.useState<BalloonPaymentFieldErrors>({});
  const [result, setResult] = React.useState<BalloonPaymentResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateBalloonPaymentInput(defaults);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: BalloonPaymentInput) => {
    const validation = validateBalloonPaymentInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateBalloonPaymentInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Loan amount: ${result.currency} ${input.loanAmount}`,
        `Amortization: ${input.amortYears || '0'} yrs ${input.amortMonths || '0'} mos`,
        `Balloon after: ${input.balloonAfter} ${input.balloonAfterUnit}`,
        `Interest rate: ${input.interestRatePercent}% (${input.compoundingMethod})`,
        `Monthly payment: ${result.currency} ${result.formattedMonthlyPayment}`,
        `Balloon payment: ${result.currency} ${result.formattedBalloonPayment}`,
        `Total repayment: ${result.currency} ${result.formattedTotalRepayment}`,
        `Total interest: ${result.currency} ${result.formattedTotalInterest}`,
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
        <BalloonPaymentForm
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
