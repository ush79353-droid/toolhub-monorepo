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
import { GrowingAnnuityForm } from './GrowingAnnuityForm';
import {
  createDefaultGrowingAnnuityInput,
  type GrowingAnnuityFieldErrors,
  type GrowingAnnuityInput,
  type GrowingAnnuityResult,
} from './types';
import { validateGrowingAnnuityInput } from './validation';

const FX_NOTE =
  'Initial deposit, annuity amount, and target final balance each have their own currency. Amounts normalize into the initial-deposit currency before calculating. Changing a currency converts that amount so the economic result stays the same.';

function inputsEqual(a: GrowingAnnuityInput, b: GrowingAnnuityInput): boolean {
  return (
    a.solveFor === b.solveFor &&
    a.direction === b.direction &&
    a.paymentFrequency === b.paymentFrequency &&
    a.annuityType === b.annuityType &&
    a.compoundingFrequency === b.compoundingFrequency &&
    a.startDate === b.startDate &&
    a.initialDeposit === b.initialDeposit &&
    a.initialDepositCurrency === b.initialDepositCurrency &&
    a.annuityAmount === b.annuityAmount &&
    a.annuityAmountCurrency === b.annuityAmountCurrency &&
    a.length === b.length &&
    a.lengthUnit === b.lengthUnit &&
    a.rateOfReturnPercent === b.rateOfReturnPercent &&
    a.annualGrowthPercent === b.annualGrowthPercent &&
    a.periodicGrowthPercent === b.periodicGrowthPercent &&
    a.growthSource === b.growthSource &&
    a.targetFinalBalance === b.targetFinalBalance &&
    a.targetFinalBalanceCurrency === b.targetFinalBalanceCurrency
  );
}

export function GrowingAnnuityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultGrowingAnnuityInput();
  const initial = validateGrowingAnnuityInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<GrowingAnnuityInput>(() => defaults);
  const [input, setInput] = React.useState<GrowingAnnuityInput>(() => defaults);
  const [errors, setErrors] = React.useState<GrowingAnnuityFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<GrowingAnnuityResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GrowingAnnuityInput) => {
    setInput(next);
    const validation = validateGrowingAnnuityInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultGrowingAnnuityInput();
    const validation = validateGrowingAnnuityInput(fresh, rates);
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
        result.summaryText,
        `Opening balance: ${getCurrencySymbol(result.calcCurrency)}${result.formattedOpeningBalance}`,
        `Final balance: ${getCurrencySymbol(result.calcCurrency)}${result.formattedFinalBalance}`,
        `Periodic payment: ${getCurrencySymbol(result.calcCurrency)}${result.formattedPeriodicPayment}`,
        `Total payments: ${getCurrencySymbol(result.calcCurrency)}${result.formattedTotalPayments}`,
        `Total return: ${getCurrencySymbol(result.calcCurrency)}${result.formattedTotalReturn}`,
        `Number of payments: ${result.numberOfPayments}`,
        `Last payment: ${result.lastPaymentDateLabel}`,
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
        <GrowingAnnuityForm input={input} errors={errors} result={result} onChange={apply} />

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
