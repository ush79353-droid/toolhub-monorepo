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
import { BondPriceForm } from './BondPriceForm';
import { COUPON_FREQUENCY_OPTIONS } from './types';
import {
  createDefaultInput,
  type BondPriceFieldErrors,
  type BondPriceInput,
  type BondPriceResult,
} from './types';
import { validateBondPriceInput } from './validation';

const FX_NOTE =
  'Face value is the calculation currency. Coupon per period, annual coupon, and bond price each have independent currencies. Changing face currency converts the face amount; changing a result currency only re-expresses that output. Coupon rate %, YTM %, years, and frequency are never converted.';

function inputsEqual(a: BondPriceInput, b: BondPriceInput): boolean {
  return (
    a.faceValue === b.faceValue &&
    a.faceValueCurrency === b.faceValueCurrency &&
    a.annualCouponRatePercent === b.annualCouponRatePercent &&
    a.couponFrequency === b.couponFrequency &&
    a.couponPerPeriodCurrency === b.couponPerPeriodCurrency &&
    a.annualCouponCurrency === b.annualCouponCurrency &&
    a.yearsToMaturity === b.yearsToMaturity &&
    a.yieldToMaturityPercent === b.yieldToMaturityPercent &&
    a.bondPriceCurrency === b.bondPriceCurrency
  );
}

export function BondPriceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BondPriceInput>(() => defaults);
  const [input, setInput] = React.useState<BondPriceInput>(() => defaults);
  const [errors, setErrors] = React.useState<BondPriceFieldErrors>({});
  const [result, setResult] = React.useState<BondPriceResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateBondPriceInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: BondPriceInput) => {
    const validation = validateBondPriceInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateBondPriceInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const faceSymbol = getCurrencySymbol(input.faceValueCurrency);
  const couponPeriodSymbol = getCurrencySymbol(
    result?.couponPerPeriodCurrency ?? input.couponPerPeriodCurrency
  );
  const annualSymbol = getCurrencySymbol(
    result?.annualCouponCurrency ?? input.annualCouponCurrency
  );
  const priceSymbol = getCurrencySymbol(
    result?.bondPriceCurrency ?? input.bondPriceCurrency
  );
  const frequencyLabel =
    COUPON_FREQUENCY_OPTIONS.find((o) => o.value === input.couponFrequency)?.label ??
    input.couponFrequency;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Face value: ${faceSymbol}${input.faceValue}`,
        `Annual coupon rate: ${input.annualCouponRatePercent}%`,
        `Coupon frequency: ${frequencyLabel}`,
        `Coupon per period: ${couponPeriodSymbol}${result.formattedCouponPerPeriod}`,
        `Annual coupon: ${annualSymbol}${result.formattedAnnualCoupon}`,
        `Years to maturity: ${input.yearsToMaturity}`,
        `Yield to maturity: ${input.yieldToMaturityPercent}%`,
        `Bond price: ${priceSymbol}${result.formattedBondPrice}`,
        'Assumption: regular coupon dates (clean price); no accrued interest.',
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
        <BondPriceForm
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
