'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { PricePerSqftForm } from './PricePerSqftForm';
import { PricePerSqftResults } from './PricePerSqftResults';
import {
  createDefaultInput,
  type PricePerSqftFieldErrors,
  type PricePerSqftInput,
  type PricePerSqftResult,
} from './types';
import { validatePricePerSqftInput } from './validation';

function inputsEqual(a: PricePerSqftInput, b: PricePerSqftInput): boolean {
  return (
    a.calculationMode === b.calculationMode &&
    a.pricingContext === b.pricingContext &&
    a.rentalPeriod === b.rentalPeriod &&
    a.currency === b.currency &&
    a.price === b.price &&
    a.area === b.area &&
    a.pricePerArea === b.pricePerArea &&
    a.areaUnit === b.areaUnit &&
    a.compareSecondProperty === b.compareSecondProperty &&
    a.secondPrice === b.secondPrice &&
    a.secondArea === b.secondArea &&
    a.secondPricePerArea === b.secondPricePerArea &&
    a.secondAreaUnit === b.secondAreaUnit
  );
}

export function PricePerSquareFootCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PricePerSqftInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PricePerSqftInput>(() => defaults);
  const [errors, setErrors] = React.useState<PricePerSqftFieldErrors>({});
  const [result, setResult] = React.useState<PricePerSqftResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PricePerSqftInput) => {
    const validation = validatePricePerSqftInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validatePricePerSqftInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Unit price: ${result.formattedPricePerArea} ${result.pricePerAreaUnitLabel}`,
        `Price/rent: ${symbol}${result.formattedPrice} ${result.currency}`,
        `Area: ${result.formattedArea}`,
        result.formattedAbsoluteDifference !== null
          ? `Difference (B−A): ${result.formattedAbsoluteDifference}`
          : null,
        result.formattedPercentageDifference !== null
          ? `Relative vs A: ${result.formattedPercentageDifference}%`
          : null,
        result.cheaperLabel,
        'Formula: Price per area = Price / Area',
      ]
        .filter(Boolean)
        .join('\n')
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
            Calculate price or rent per square foot or meter, reverse to total
            price or area, and optionally compare a second property.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PricePerSqftForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <PricePerSqftResults result={result} />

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
