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
import { FutureValueOfAnnuityForm } from './FutureValueOfAnnuityForm';
import {
  createDefaultInput,
  type FutureValueOfAnnuityFieldErrors,
  type FutureValueOfAnnuityInput,
  type FutureValueOfAnnuityResult,
} from './types';
import { validateFutureValueOfAnnuityInput } from './validation';

const FX_NOTE =
  'Payment amount and future value each have their own currency. Changing payment currency converts that amount; changing result currency only re-expresses the calculated future value. Interest rate, term, frequencies, and growth are never converted.';

function inputsEqual(a: FutureValueOfAnnuityInput, b: FutureValueOfAnnuityInput): boolean {
  return (
    a.paymentAmount === b.paymentAmount &&
    a.paymentCurrency === b.paymentCurrency &&
    a.interestRatePercent === b.interestRatePercent &&
    a.termLength === b.termLength &&
    a.termUnit === b.termUnit &&
    a.compoundingFrequency === b.compoundingFrequency &&
    a.paymentFrequency === b.paymentFrequency &&
    a.annuityKind === b.annuityKind &&
    a.growthRatePercent === b.growthRatePercent &&
    a.resultCurrency === b.resultCurrency
  );
}

export function FutureValueOfAnnuityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateFutureValueOfAnnuityInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<FutureValueOfAnnuityInput>(() => defaults);
  const [input, setInput] = React.useState<FutureValueOfAnnuityInput>(() => defaults);
  const [errors, setErrors] = React.useState<FutureValueOfAnnuityFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<FutureValueOfAnnuityResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: FutureValueOfAnnuityInput) => {
    setInput(next);
    const validation = validateFutureValueOfAnnuityInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateFutureValueOfAnnuityInput(fresh, rates);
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
        `Payment: ${getCurrencySymbol(input.paymentCurrency)}${input.paymentAmount}`,
        `Interest rate: ${input.interestRatePercent}%`,
        `Term: ${input.termLength} ${input.termUnit}`,
        `Compounding: ${input.compoundingFrequency}`,
        `Payment frequency: ${input.paymentFrequency}`,
        `Type: ${input.annuityKind}`,
        `Growth: ${input.growthRatePercent}%`,
        `Future value: ${getCurrencySymbol(result.resultCurrency)}${result.formattedFutureValue}`,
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
        <FutureValueOfAnnuityForm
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
