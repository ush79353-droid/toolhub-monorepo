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
import { RentIncreaseForm } from './RentIncreaseForm';
import {
  createDefaultRentIncreaseInput,
  type RentIncreaseFieldErrors,
  type RentIncreaseInput,
  type RentIncreaseResult,
} from './types';
import { validateRentIncreaseInput } from './validation';

const FX_NOTE =
  'Current rent and expected future rent each have their own currency. Growth math runs in the current-rent currency; changing result currency only re-expresses the future rent. Percent and years are never converted.';

function inputsEqual(a: RentIncreaseInput, b: RentIncreaseInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function RentIncreaseCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultRentIncreaseInput();
  const initial = validateRentIncreaseInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<RentIncreaseInput>(() => defaults);
  const [input, setInput] = React.useState<RentIncreaseInput>(() => defaults);
  const [errors, setErrors] = React.useState<RentIncreaseFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<RentIncreaseResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: RentIncreaseInput) => {
    setInput(next);
    const validation = validateRentIncreaseInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultRentIncreaseInput();
    const validation = validateRentIncreaseInput(fresh, rates);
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
        `Current annual rent: ${getCurrencySymbol(input.currentRentCurrency)}${input.currentAnnualRent}`,
        `Average rent change: ${input.averageRentChangePercent}% / year`,
        `Number of years: ${input.numberOfYears}`,
        `Expected future annual rent: ${getCurrencySymbol(input.futureRentCurrency)}${result.formattedFutureAnnualRent}`,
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
        <RentIncreaseForm input={input} errors={errors} result={result} onChange={apply} />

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
