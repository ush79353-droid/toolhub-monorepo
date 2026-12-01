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
import { LeveredFreeCashFlowForm } from './LeveredFreeCashFlowForm';
import {
  createDefaultInput,
  type LeveredFreeCashFlowFieldErrors,
  type LeveredFreeCashFlowInput,
  type LeveredFreeCashFlowResult,
} from './types';
import { validateLeveredFreeCashFlowInput } from './validation';

const FX_NOTE =
  'EBITDA, CapEx, working-capital change, debt repayments, and levered FCF each have their own currency. Inputs are normalized into the result currency before Levered FCF = EBITDA − CapEx − ΔWC − Debt repayments. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: LeveredFreeCashFlowInput,
  b: LeveredFreeCashFlowInput
): boolean {
  return (
    a.ebitda === b.ebitda &&
    a.ebitdaCurrency === b.ebitdaCurrency &&
    a.capex === b.capex &&
    a.capexCurrency === b.capexCurrency &&
    a.changeInWc === b.changeInWc &&
    a.changeInWcCurrency === b.changeInWcCurrency &&
    a.debtRepayments === b.debtRepayments &&
    a.debtRepaymentsCurrency === b.debtRepaymentsCurrency &&
    a.leveredFcfCurrency === b.leveredFcfCurrency
  );
}

export function LeveredFreeCashFlowCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<LeveredFreeCashFlowInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<LeveredFreeCashFlowInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<LeveredFreeCashFlowFieldErrors>(
    {}
  );
  const [result, setResult] =
    React.useState<LeveredFreeCashFlowResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: LeveredFreeCashFlowInput) => {
    const validation = validateLeveredFreeCashFlowInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateLeveredFreeCashFlowInput(fresh, rates);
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
  const ebitdaSymbol = getCurrencySymbol(input.ebitdaCurrency);
  const capexSymbol = getCurrencySymbol(input.capexCurrency);
  const wcSymbol = getCurrencySymbol(input.changeInWcCurrency);
  const debtSymbol = getCurrencySymbol(input.debtRepaymentsCurrency);
  const fcfSymbol = getCurrencySymbol(
    result?.currency ?? input.leveredFcfCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `EBITDA: ${ebitdaSymbol}${input.ebitda} ${input.ebitdaCurrency}`,
        `CapEx: ${capexSymbol}${input.capex} ${input.capexCurrency}`,
        `ΔWC: ${wcSymbol}${input.changeInWc} ${input.changeInWcCurrency}`,
        `Debt repayments: ${debtSymbol}${input.debtRepayments} ${input.debtRepaymentsCurrency}`,
        `Levered FCF: ${fcfSymbol}${result.formattedLeveredFcf} ${result.currency}`,
        `Formula: Levered FCF = EBITDA − CapEx − ΔWC − Debt repayments`,
        `Simplified estimate: not a full FCFE calculation.`,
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
          <p className="text-xs font-normal text-muted-foreground">
            {currencyNote}
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LeveredFreeCashFlowForm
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
