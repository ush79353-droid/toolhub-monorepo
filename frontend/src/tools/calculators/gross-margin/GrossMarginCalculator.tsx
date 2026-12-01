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
import { GrossMarginForm } from './GrossMarginForm';
import {
  createDefaultInput,
  type GrossMarginFieldErrors,
  type GrossMarginInput,
  type GrossMarginResult,
} from './types';
import { validateGrossMarginInput } from './validation';

const FX_NOTE =
  'Revenue, COGS, and gross profit each have their own currency. COGS normalizes into the revenue currency before subtracting. Changing a money currency converts that amount so the margin percent stays the same.';

function inputsEqual(a: GrossMarginInput, b: GrossMarginInput): boolean {
  return (
    a.revenue === b.revenue &&
    a.revenueCurrency === b.revenueCurrency &&
    a.cogs === b.cogs &&
    a.cogsCurrency === b.cogsCurrency &&
    a.profitCurrency === b.profitCurrency
  );
}

export function GrossMarginCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateGrossMarginInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<GrossMarginInput>(() => defaults);
  const [input, setInput] = React.useState<GrossMarginInput>(() => defaults);
  const [errors, setErrors] = React.useState<GrossMarginFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<GrossMarginResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GrossMarginInput) => {
    setInput(next);
    const validation = validateGrossMarginInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateGrossMarginInput(fresh, rates);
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
        `Revenue: ${getCurrencySymbol(input.revenueCurrency)}${input.revenue}`,
        `COGS: ${getCurrencySymbol(input.cogsCurrency)}${input.cogs}`,
        `Gross profit: ${getCurrencySymbol(result.profitCurrency)}${result.formattedGrossProfit}`,
        `Gross margin: ${result.formattedMarginPercent}%`,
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
        <GrossMarginForm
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
