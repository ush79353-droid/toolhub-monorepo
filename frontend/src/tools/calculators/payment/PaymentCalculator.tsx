'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { PaymentForm } from './PaymentForm';
import {
  createDefaultInput,
  type PaymentFieldErrors,
  type PaymentInput,
  type PaymentResult,
  type ScheduleView,
} from './types';
import { validatePaymentInput } from './validation';

function inputsEqual(a: PaymentInput, b: PaymentInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PaymentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validatePaymentInput(defaults);
  const [baseline, setBaseline] = React.useState<PaymentInput>(() => defaults);
  const [input, setInput] = React.useState<PaymentInput>(() => defaults);
  const [errors, setErrors] = React.useState<PaymentFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<PaymentResult | null>(() => initial.result);
  const [scheduleView, setScheduleView] = React.useState<ScheduleView>('annual');
  const [shared, setShared] = React.useState(false);

  const applyDraft = (next: PaymentInput) => {
    setInput(next);
    // Live-clear field errors while typing; full calc on Calculate.
    const partial = validatePaymentInput(next);
    setErrors(partial.errors);
  };

  const handleCalculate = () => {
    const validation = validatePaymentInput(input);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validatePaymentInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setScheduleView('annual');
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Mode: ${input.mode === 'fixed-term' ? 'Fixed Term' : 'Fixed Payments'}`,
        `Loan amount: $${input.loanAmount}`,
        input.mode === 'fixed-term'
          ? `Loan term: ${input.loanTermYears} years`
          : `Monthly payment: $${input.monthlyPayment}`,
        `Interest rate: ${input.interestRatePercent}%`,
        `Monthly payment: ${result.formattedMonthlyPayment}`,
        `Payments: ${result.numberOfPayments}`,
        `Total repayment: ${result.formattedTotalRepayment}`,
        `Total interest: ${result.formattedTotalInterest}`,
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
            Fixed-term or fixed-payment amortization in USD. Modify values and click Calculate.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PaymentForm
          input={input}
          errors={errors}
          result={result}
          scheduleView={scheduleView}
          onChange={applyDraft}
          onCalculate={handleCalculate}
          onClear={handleReset}
          onScheduleViewChange={setScheduleView}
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
