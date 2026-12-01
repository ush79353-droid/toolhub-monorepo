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
import { PresentValueOfAnnuityForm } from './PresentValueOfAnnuityForm';
import {
  createDefaultInput,
  type PresentValueOfAnnuityFieldErrors,
  type PresentValueOfAnnuityInput,
  type PresentValueOfAnnuityResult,
} from './types';
import { validatePresentValueOfAnnuityInput } from './validation';

const FX_NOTE =
  'Payment amount and present value each have their own currency. Changing payment currency converts that amount; changing result currency only re-expresses the calculated present value. Interest rate, term, frequencies, and growth are never converted.';

function inputsEqual(a: PresentValueOfAnnuityInput, b: PresentValueOfAnnuityInput): boolean {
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

export function PresentValueOfAnnuityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validatePresentValueOfAnnuityInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<PresentValueOfAnnuityInput>(() => defaults);
  const [input, setInput] = React.useState<PresentValueOfAnnuityInput>(() => defaults);
  const [errors, setErrors] = React.useState<PresentValueOfAnnuityFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<PresentValueOfAnnuityResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PresentValueOfAnnuityInput) => {
    setInput(next);
    const validation = validatePresentValueOfAnnuityInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validatePresentValueOfAnnuityInput(fresh, rates);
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
        `Present value: ${getCurrencySymbol(result.resultCurrency)}${result.formattedPresentValue}`,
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
        <PresentValueOfAnnuityForm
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
