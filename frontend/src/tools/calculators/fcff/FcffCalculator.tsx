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
import { FcffForm } from './FcffForm';
import {
  createDefaultInput,
  FCFF_SOURCE_OPTIONS,
  sourceValueLabel,
  type FcffFieldErrors,
  type FcffInput,
  type FcffResult,
} from './types';
import { validateFcffInput } from './validation';

const FX_NOTE =
  'Source value, D&A, interest, CapEx, working capital, and FCFF each have their own currency. Money fields are normalized into the FCFF currency before the formula runs. Corporate tax % is never FX-converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: FcffInput, b: FcffInput): boolean {
  return (
    a.source === b.source &&
    a.sourceValue === b.sourceValue &&
    a.sourceValueCurrency === b.sourceValueCurrency &&
    a.depreciation === b.depreciation &&
    a.depreciationCurrency === b.depreciationCurrency &&
    a.interest === b.interest &&
    a.interestCurrency === b.interestCurrency &&
    a.taxRatePercent === b.taxRatePercent &&
    a.capex === b.capex &&
    a.capexCurrency === b.capexCurrency &&
    a.nwc === b.nwc &&
    a.nwcCurrency === b.nwcCurrency &&
    a.fcffCurrency === b.fcffCurrency &&
    a.sourceOpen === b.sourceOpen &&
    a.adjustmentsOpen === b.adjustmentsOpen
  );
}

export function FcffCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FcffInput>(() => defaults);
  const [input, setInput] = React.useState<FcffInput>(() => defaults);
  const [errors, setErrors] = React.useState<FcffFieldErrors>({});
  const [result, setResult] = React.useState<FcffResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: FcffInput) => {
    const validation = validateFcffInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateFcffInput(fresh, rates);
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
  const sourceOpt = FCFF_SOURCE_OPTIONS.find((o) => o.value === input.source);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Source: ${sourceOpt?.label ?? input.source}`,
        `${sourceValueLabel(input.source)}: ${getCurrencySymbol(input.sourceValueCurrency)}${input.sourceValue} ${input.sourceValueCurrency}`,
        `FCFF: ${getCurrencySymbol(result.currency)}${result.formattedFcff} ${result.currency}`,
        result.formulaLabel,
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
        <FcffForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          ratesWarning={ratesStatus.warning}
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
