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
import { GrossRentMultiplierForm } from './GrossRentMultiplierForm';
import {
  createDefaultInput,
  type GrossRentMultiplierFieldErrors,
  type GrossRentMultiplierInput,
  type GrossRentMultiplierResult,
} from './types';
import { validateGrossRentMultiplierInput } from './validation';

const FX_NOTE =
  'Property price and gross rental income each have their own currency. Income is annualized, then both amounts normalize into the property-price currency before division. Changing a money currency converts that amount so the GRM stays the same. The multiplier and rent period are never FX-converted.';

function inputsEqual(
  a: GrossRentMultiplierInput,
  b: GrossRentMultiplierInput
): boolean {
  return (
    a.propertyPrice === b.propertyPrice &&
    a.propertyPriceCurrency === b.propertyPriceCurrency &&
    a.grossRentalIncome === b.grossRentalIncome &&
    a.grossRentalIncomeCurrency === b.grossRentalIncomeCurrency &&
    a.rentPeriod === b.rentPeriod
  );
}

export function GrossRentMultiplierCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateGrossRentMultiplierInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<GrossRentMultiplierInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<GrossRentMultiplierInput>(() => defaults);
  const [errors, setErrors] = React.useState<GrossRentMultiplierFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<GrossRentMultiplierResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: GrossRentMultiplierInput) => {
    setInput(next);
    const validation = validateGrossRentMultiplierInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateGrossRentMultiplierInput(fresh, rates);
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
        `Property price: ${getCurrencySymbol(input.propertyPriceCurrency)}${input.propertyPrice}`,
        `Gross rental income: ${getCurrencySymbol(input.grossRentalIncomeCurrency)}${input.grossRentalIncome}/${input.rentPeriod}`,
        `Gross rent multiplier: ${result.formattedGrossRentMultiplier}`,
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
        <GrossRentMultiplierForm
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
