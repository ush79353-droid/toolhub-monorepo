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
import { UnleveredFreeCashFlowForm } from './UnleveredFreeCashFlowForm';
import {
  createDefaultInput,
  type UnleveredFreeCashFlowFieldErrors,
  type UnleveredFreeCashFlowInput,
  type UnleveredFreeCashFlowResult,
} from './types';
import { validateUnleveredFreeCashFlowInput } from './validation';

const FX_NOTE =
  'EBIT, D&A, CapEx, ΔWC, and UFCF each have their own currency. Inputs are normalized into the result currency before NOPAT = EBIT × (1 − ETR/100) and UFCF = NOPAT + DA − CapEx − ΔWC. The tax rate is never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: UnleveredFreeCashFlowInput,
  b: UnleveredFreeCashFlowInput
): boolean {
  return (
    a.ebit === b.ebit &&
    a.ebitCurrency === b.ebitCurrency &&
    a.etr === b.etr &&
    a.da === b.da &&
    a.daCurrency === b.daCurrency &&
    a.capex === b.capex &&
    a.capexCurrency === b.capexCurrency &&
    a.changeInWc === b.changeInWc &&
    a.changeInWcCurrency === b.changeInWcCurrency &&
    a.ufcfCurrency === b.ufcfCurrency
  );
}

export function UnleveredFreeCashFlowCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<UnleveredFreeCashFlowInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<UnleveredFreeCashFlowInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<UnleveredFreeCashFlowFieldErrors>(
    {}
  );
  const [result, setResult] =
    React.useState<UnleveredFreeCashFlowResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: UnleveredFreeCashFlowInput) => {
    const validation = validateUnleveredFreeCashFlowInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateUnleveredFreeCashFlowInput(fresh, rates);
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
  const ebitSymbol = getCurrencySymbol(input.ebitCurrency);
  const daSymbol = getCurrencySymbol(input.daCurrency);
  const capexSymbol = getCurrencySymbol(input.capexCurrency);
  const wcSymbol = getCurrencySymbol(input.changeInWcCurrency);
  const ufcfSymbol = getCurrencySymbol(
    result?.currency ?? input.ufcfCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `EBIT: ${ebitSymbol}${input.ebit} ${input.ebitCurrency}`,
        `ETR: ${input.etr}%`,
        `D&A: ${daSymbol}${input.da} ${input.daCurrency}`,
        `CapEx: ${capexSymbol}${input.capex} ${input.capexCurrency}`,
        `ΔWC: ${wcSymbol}${input.changeInWc} ${input.changeInWcCurrency}`,
        `UFCF: ${ufcfSymbol}${result.formattedUfcf} ${result.currency}`,
        `Formula: NOPAT = EBIT × (1 − ETR/100); UFCF = NOPAT + DA − CapEx − ΔWC`,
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
        <UnleveredFreeCashFlowForm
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
