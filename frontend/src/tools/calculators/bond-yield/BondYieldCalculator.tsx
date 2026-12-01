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
import { BondYieldForm } from './BondYieldForm';
import {
  COUPON_FREQUENCY_OPTIONS,
  createDefaultInput,
  type BondYieldFieldErrors,
  type BondYieldInput,
  type BondYieldResult,
} from './types';
import { validateBondYieldInput } from './validation';

const FX_NOTE =
  'Face value and bond price each have their own currency. Changing a money currency converts that amount; both are normalized into the face-value currency before solving yield to maturity. Coupon rate %, frequency, years, and bond yield % are never converted.';

function inputsEqual(a: BondYieldInput, b: BondYieldInput): boolean {
  return (
    a.faceValue === b.faceValue &&
    a.faceValueCurrency === b.faceValueCurrency &&
    a.bondPrice === b.bondPrice &&
    a.bondPriceCurrency === b.bondPriceCurrency &&
    a.annualCouponRatePercent === b.annualCouponRatePercent &&
    a.couponFrequency === b.couponFrequency &&
    a.yearsToMaturity === b.yearsToMaturity
  );
}

export function BondYieldCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BondYieldInput>(() => defaults);
  const [input, setInput] = React.useState<BondYieldInput>(() => defaults);
  const [errors, setErrors] = React.useState<BondYieldFieldErrors>({});
  const [result, setResult] = React.useState<BondYieldResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateBondYieldInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: BondYieldInput) => {
    const validation = validateBondYieldInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateBondYieldInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const faceSymbol = getCurrencySymbol(input.faceValueCurrency);
  const bondSymbol = getCurrencySymbol(input.bondPriceCurrency);
  const frequencyLabel =
    COUPON_FREQUENCY_OPTIONS.find((o) => o.value === input.couponFrequency)?.label ??
    input.couponFrequency;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Face value: ${faceSymbol}${input.faceValue}`,
        `Bond price: ${bondSymbol}${input.bondPrice}`,
        `Annual coupon rate: ${input.annualCouponRatePercent}%`,
        `Coupon frequency: ${frequencyLabel}`,
        `Years to maturity: ${input.yearsToMaturity}`,
        `Bond yield (YTM): ${result.formattedBondYieldPercent}%`,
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
        <BondYieldForm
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
