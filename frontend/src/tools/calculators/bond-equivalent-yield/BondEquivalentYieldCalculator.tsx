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
import { BondEquivalentYieldForm } from './BondEquivalentYieldForm';
import {
  createDefaultInput,
  type BondEquivalentYieldFieldErrors,
  type BondEquivalentYieldInput,
  type BondEquivalentYieldResult,
} from './types';
import { validateBondEquivalentYieldInput } from './validation';

const FX_NOTE =
  'Bond price and face value each have their own currency. Amounts are normalized into the face-value currency before BEY runs. Days to maturity and BEY % are never converted. Investment-basis BEY uses a 365-day year and is not bank discount yield, YTM, or coupon current yield.';

function inputsEqual(
  a: BondEquivalentYieldInput,
  b: BondEquivalentYieldInput
): boolean {
  return (
    a.bondPrice === b.bondPrice &&
    a.bondPriceCurrency === b.bondPriceCurrency &&
    a.faceValue === b.faceValue &&
    a.faceValueCurrency === b.faceValueCurrency &&
    a.daysToMaturity === b.daysToMaturity
  );
}

export function BondEquivalentYieldCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BondEquivalentYieldInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<BondEquivalentYieldInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<BondEquivalentYieldFieldErrors>(
    {}
  );
  const [result, setResult] = React.useState<BondEquivalentYieldResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateBondEquivalentYieldInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: BondEquivalentYieldInput) => {
    const validation = validateBondEquivalentYieldInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateBondEquivalentYieldInput(fresh, rates);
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
  const bondSymbol = getCurrencySymbol(input.bondPriceCurrency);
  const faceSymbol = getCurrencySymbol(input.faceValueCurrency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Bond price: ${bondSymbol}${input.bondPrice}`,
        `Face value: ${faceSymbol}${input.faceValue}`,
        `Days to maturity: ${input.daysToMaturity}`,
        `Bond equivalent yield (BEY): ${result.formattedBeyPercent}% (365-day investment basis; not bank discount / YTM / current yield)`,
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
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BondEquivalentYieldForm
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
