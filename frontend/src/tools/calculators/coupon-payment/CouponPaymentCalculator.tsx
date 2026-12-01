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
import { CouponPaymentForm } from './CouponPaymentForm';
import {
  createDefaultInput,
  type CouponPaymentFieldErrors,
  type CouponPaymentInput,
  type CouponPaymentResult,
} from './types';
import { validateCouponPaymentInput } from './validation';

const FX_NOTE =
  'Face value and coupon payment each have their own currency. Changing face currency converts face value and market price; changing result currency only re-expresses the coupon payment. Coupon rate %, payment count, and current yield % are never converted.';

function inputsEqual(a: CouponPaymentInput, b: CouponPaymentInput): boolean {
  return (
    a.faceValue === b.faceValue &&
    a.faceValueCurrency === b.faceValueCurrency &&
    a.annualCouponRatePercent === b.annualCouponRatePercent &&
    a.paymentsPerAnnum === b.paymentsPerAnnum &&
    a.couponPaymentCurrency === b.couponPaymentCurrency &&
    a.marketPrice === b.marketPrice &&
    a.currentYieldOpen === b.currentYieldOpen
  );
}

export function CouponPaymentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CouponPaymentInput>(() => defaults);
  const [input, setInput] = React.useState<CouponPaymentInput>(() => defaults);
  const [errors, setErrors] = React.useState<CouponPaymentFieldErrors>({});
  const [result, setResult] = React.useState<CouponPaymentResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateCouponPaymentInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: CouponPaymentInput) => {
    const validation = validateCouponPaymentInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCouponPaymentInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const faceSymbol = getCurrencySymbol(input.faceValueCurrency);
  const resultSymbol = getCurrencySymbol(
    result?.couponPaymentCurrency ?? input.couponPaymentCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Face value: ${faceSymbol}${input.faceValue}`,
        `Annual coupon rate: ${input.annualCouponRatePercent}%`,
        `Payments per annum: ${input.paymentsPerAnnum}`,
        `Coupon payment: ${resultSymbol}${result.formattedCouponPayment}`,
        input.marketPrice.trim()
          ? `Market price: ${faceSymbol}${input.marketPrice}`
          : null,
        result.formattedCurrentYieldPercent
          ? `Current yield: ${result.formattedCurrentYieldPercent}%`
          : null,
        currencyNote,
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CouponPaymentForm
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
