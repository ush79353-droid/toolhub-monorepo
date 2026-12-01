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
import { AnnuityPayoutForm } from './AnnuityPayoutForm';
import {
  createDefaultInput,
  type AnnuityPayoutFieldErrors,
  type AnnuityPayoutInput,
  type AnnuityPayoutResult,
} from './types';
import { validateAnnuityPayoutInput } from './validation';

const FX_NOTE =
  'Initial balance, payment amount, and final balance each have their own currency. Changing a money currency converts that amount using stored rates. Rates, lengths, and frequencies are never converted.';

function inputsEqual(a: AnnuityPayoutInput, b: AnnuityPayoutInput): boolean {
  return (
    a.mode === b.mode &&
    a.initialBalance === b.initialBalance &&
    a.initialBalanceCurrency === b.initialBalanceCurrency &&
    a.payoutFrequency === b.payoutFrequency &&
    a.annuityType === b.annuityType &&
    a.lengthYears === b.lengthYears &&
    a.lengthMonths === b.lengthMonths &&
    a.paymentAmount === b.paymentAmount &&
    a.paymentAmountCurrency === b.paymentAmountCurrency &&
    a.annualRatePercent === b.annualRatePercent &&
    a.setAdvanced === b.setAdvanced &&
    a.compoundingFrequency === b.compoundingFrequency &&
    a.finalBalance === b.finalBalance &&
    a.finalBalanceCurrency === b.finalBalanceCurrency &&
    a.annualGrowthPercent === b.annualGrowthPercent
  );
}

export function AnnuityPayoutCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateAnnuityPayoutInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<AnnuityPayoutInput>(() => defaults);
  const [input, setInput] = React.useState<AnnuityPayoutInput>(() => defaults);
  const [errors, setErrors] = React.useState<AnnuityPayoutFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<AnnuityPayoutResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: AnnuityPayoutInput) => {
    setInput(next);
    const validation = validateAnnuityPayoutInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateAnnuityPayoutInput(fresh, rates);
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
        `Mode: ${input.mode === 'fixedLength' ? 'Fixed length' : 'Fixed payment'}`,
        `Initial balance: ${getCurrencySymbol(input.initialBalanceCurrency)}${input.initialBalance}`,
        `Payout frequency: ${input.payoutFrequency}`,
        `Type: ${input.annuityType}`,
        result.summaryPrimary,
        result.summaryInterest,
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
        <AnnuityPayoutForm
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
