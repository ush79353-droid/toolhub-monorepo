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
import { OperatingCashFlowForm } from './OperatingCashFlowForm';
import {
  createDefaultInput,
  type OperatingCashFlowFieldErrors,
  type OperatingCashFlowInput,
  type OperatingCashFlowResult,
} from './types';
import { validateOperatingCashFlowInput } from './validation';

const FX_NOTE =
  'Every money field has its own currency. Inputs are normalized into the operating cash flow currency before WC adj = −ΔInv −ΔAR +ΔAP +ΔTax payable and OCF = NI + Dep + Amort + WC adj + Other. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: OperatingCashFlowInput,
  b: OperatingCashFlowInput
): boolean {
  return (
    a.netIncome === b.netIncome &&
    a.netIncomeCurrency === b.netIncomeCurrency &&
    a.depreciation === b.depreciation &&
    a.depreciationCurrency === b.depreciationCurrency &&
    a.amortization === b.amortization &&
    a.amortizationCurrency === b.amortizationCurrency &&
    a.changeInInventories === b.changeInInventories &&
    a.changeInInventoriesCurrency === b.changeInInventoriesCurrency &&
    a.changeInAr === b.changeInAr &&
    a.changeInArCurrency === b.changeInArCurrency &&
    a.changeInAp === b.changeInAp &&
    a.changeInApCurrency === b.changeInApCurrency &&
    a.incomeTaxPayable === b.incomeTaxPayable &&
    a.incomeTaxPayableCurrency === b.incomeTaxPayableCurrency &&
    a.netOtherCashFlows === b.netOtherCashFlows &&
    a.netOtherCashFlowsCurrency === b.netOtherCashFlowsCurrency &&
    a.changeInOperatingWcCurrency === b.changeInOperatingWcCurrency &&
    a.operatingCashFlowCurrency === b.operatingCashFlowCurrency &&
    a.balanceChangesOpen === b.balanceChangesOpen
  );
}

export function OperatingCashFlowCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<OperatingCashFlowInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<OperatingCashFlowInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<OperatingCashFlowFieldErrors>({});
  const [result, setResult] =
    React.useState<OperatingCashFlowResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: OperatingCashFlowInput) => {
    const validation = validateOperatingCashFlowInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateOperatingCashFlowInput(fresh, rates);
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
  const ocfSymbol = getCurrencySymbol(
    result?.operatingCashFlowCurrency ?? input.operatingCashFlowCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Net income: ${getCurrencySymbol(input.netIncomeCurrency)}${input.netIncome} ${input.netIncomeCurrency}`,
        `Depreciation: ${getCurrencySymbol(input.depreciationCurrency)}${input.depreciation} ${input.depreciationCurrency}`,
        `Amortization: ${getCurrencySymbol(input.amortizationCurrency)}${input.amortization} ${input.amortizationCurrency}`,
        `ΔInventories: ${getCurrencySymbol(input.changeInInventoriesCurrency)}${input.changeInInventories} ${input.changeInInventoriesCurrency}`,
        `ΔAR: ${getCurrencySymbol(input.changeInArCurrency)}${input.changeInAr} ${input.changeInArCurrency}`,
        `ΔAP: ${getCurrencySymbol(input.changeInApCurrency)}${input.changeInAp} ${input.changeInApCurrency}`,
        `ΔTax payable: ${getCurrencySymbol(input.incomeTaxPayableCurrency)}${input.incomeTaxPayable} ${input.incomeTaxPayableCurrency}`,
        `Net other: ${getCurrencySymbol(input.netOtherCashFlowsCurrency)}${input.netOtherCashFlows} ${input.netOtherCashFlowsCurrency}`,
        `WC cash adj: ${getCurrencySymbol(result.changeInOperatingWcCurrency)}${result.formattedChangeInOperatingWc} ${result.changeInOperatingWcCurrency}`,
        `Operating cash flow: ${ocfSymbol}${result.formattedOperatingCashFlow} ${result.operatingCashFlowCurrency}`,
        `Formula: OCF = NI + Dep + Amort + (−ΔInv −ΔAR +ΔAP +ΔTax) + Other`,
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
        <OperatingCashFlowForm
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
