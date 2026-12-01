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
import { EbitdaMarginForm } from './EbitdaMarginForm';
import {
  createDefaultInput,
  type EbitdaMarginFieldErrors,
  type EbitdaMarginInput,
  type EbitdaMarginResult,
} from './types';
import { validateEbitdaMarginInput } from './validation';

const FX_NOTE =
  'Total revenues and EBITDA each have their own currency. Amounts normalize into the total-revenues currency before dividing. Changing a currency converts that amount so the margin stays the same.';

function inputsEqual(a: EbitdaMarginInput, b: EbitdaMarginInput): boolean {
  return (
    a.totalRevenues === b.totalRevenues &&
    a.totalRevenuesCurrency === b.totalRevenuesCurrency &&
    a.ebitda === b.ebitda &&
    a.ebitdaCurrency === b.ebitdaCurrency
  );
}

export function EbitdaMarginCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateEbitdaMarginInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<EbitdaMarginInput>(() => defaults);
  const [input, setInput] = React.useState<EbitdaMarginInput>(() => defaults);
  const [errors, setErrors] = React.useState<EbitdaMarginFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<EbitdaMarginResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: EbitdaMarginInput) => {
    setInput(next);
    const validation = validateEbitdaMarginInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateEbitdaMarginInput(fresh, rates);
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
        `Total revenues: ${getCurrencySymbol(input.totalRevenuesCurrency)}${input.totalRevenues}`,
        `EBITDA: ${getCurrencySymbol(input.ebitdaCurrency)}${input.ebitda}`,
        `EBITDA margin: ${result.formattedMarginPercent}%`,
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
        <EbitdaMarginForm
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
