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
import { IRP_DAY_BASIS } from './calculation';
import { InterestRateParityForm } from './InterestRateParityForm';
import {
  createDefaultInput,
  type InterestRateParityFieldErrors,
  type InterestRateParityInput,
  type InterestRateParityResult,
} from './types';
import { validateInterestRateParityInput } from './validation';

const FX_NOTE =
  'Spot and forward selectors are quote (price) currencies for an FX rate quoted as price-currency units per one base-currency unit. Changing the spot currency re-quotes that rate with stored MongoDB FX; the forward selector only re-expresses the calculated quote. Interest rates and contract days are never converted.';

function inputsEqual(
  a: InterestRateParityInput,
  b: InterestRateParityInput
): boolean {
  return (
    a.version === b.version &&
    a.contractDays === b.contractDays &&
    a.annualisedPriceRatePercent === b.annualisedPriceRatePercent &&
    a.priceRatePercent === b.priceRatePercent &&
    a.priceRateSource === b.priceRateSource &&
    a.annualisedBaseRatePercent === b.annualisedBaseRatePercent &&
    a.baseRatePercent === b.baseRatePercent &&
    a.baseRateSource === b.baseRateSource &&
    a.spotPrice === b.spotPrice &&
    a.spotCurrency === b.spotCurrency &&
    a.forwardCurrency === b.forwardCurrency
  );
}

export function InterestRateParityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<InterestRateParityInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<InterestRateParityInput>(() => defaults);
  const [errors, setErrors] = React.useState<InterestRateParityFieldErrors>({});
  const [result, setResult] = React.useState<InterestRateParityResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateInterestRateParityInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: InterestRateParityInput) => {
    setInput(next);
    const validation = validateInterestRateParityInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateInterestRateParityInput(fresh, rates);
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
        `Version: ${input.version}`,
        `Contract days: ${input.contractDays} (day basis ${IRP_DAY_BASIS})`,
        `Annualised price rate: ${result.annualisedPriceRatePercent}% → period ${result.priceRatePercent}%`,
        `Annualised base rate: ${result.annualisedBaseRatePercent}% → period ${result.baseRatePercent}%`,
        `Spot: ${getCurrencySymbol(input.spotCurrency)}${input.spotPrice} (price per base)`,
        `${
          input.version === 'covered'
            ? 'Currency forward price'
            : 'Expected future spot'
        }: ${getCurrencySymbol(input.forwardCurrency)}${result.formattedForward}`,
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
        <InterestRateParityForm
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
