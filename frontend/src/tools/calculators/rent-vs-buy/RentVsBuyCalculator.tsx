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
import { RentVsBuyForm } from './RentVsBuyForm';
import {
  createDefaultInput,
  type RentVsBuyFieldErrors,
  type RentVsBuyInput,
  type RentVsBuyResult,
} from './types';
import { validateRentVsBuyInput } from './validation';

const FX_NOTE =
  'Money fields use independent currencies with real FX. Inputs normalize into “money you have” currency before comparing rent vs buy. Percentages and durations are never currency-converted.';

function inputsEqual(a: RentVsBuyInput, b: RentVsBuyInput): boolean {
  return (Object.keys(a) as (keyof RentVsBuyInput)[]).every((key) => a[key] === b[key]);
}

export function RentVsBuyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateRentVsBuyInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<RentVsBuyInput>(() => defaults);
  const [input, setInput] = React.useState<RentVsBuyInput>(() => defaults);
  const [errors, setErrors] = React.useState<RentVsBuyFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<RentVsBuyResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: RentVsBuyInput) => {
    setInput(next);
    const validation = validateRentVsBuyInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateRentVsBuyInput(fresh, rates);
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
        `Staying period: ${input.stayingPeriod} ${input.stayingUnit}`,
        `Money you have: ${getCurrencySymbol(input.moneyCurrency)}${input.moneyYouHave}`,
        `Rent cost: ${getCurrencySymbol(input.rentCostCurrency)}${result.formattedRentCost} / ${input.rentCostFrequency}`,
        `Total rent cost: ${getCurrencySymbol(input.totalRentCostCurrency)}${result.formattedTotalRentCost}`,
        `Mortgage: ${getCurrencySymbol(input.mortgageLeftCurrency)}${result.formattedMortgageLeft}`,
        `Buy cost: ${getCurrencySymbol(input.buyCostCurrency)}${result.formattedBuyCost} / ${input.buyCostFrequency}`,
        `Total buy cost: ${getCurrencySymbol(input.totalBuyCostCurrency)}${result.formattedTotalBuyCost}`,
        result.preferBuy ? 'Prefer: buy' : 'Prefer: rent',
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
        <RentVsBuyForm input={input} errors={errors} result={result} onChange={apply} />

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
