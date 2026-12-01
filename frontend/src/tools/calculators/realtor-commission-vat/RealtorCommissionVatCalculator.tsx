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
import { RealtorCommissionVatForm } from './RealtorCommissionVatForm';
import {
  createDefaultInput,
  type RealtorCommissionVatFieldErrors,
  type RealtorCommissionVatInput,
  type RealtorCommissionVatResult,
} from './types';
import { validateRealtorCommissionVatInput } from './validation';

const FX_NOTE =
  'Commission % is VAT-exclusive: VAT applies to the net commission only, not the full house price. House price, commission gross, and owner receives each have their own currency. Commission % and VAT % are never converted.';

function inputsEqual(
  a: RealtorCommissionVatInput,
  b: RealtorCommissionVatInput
): boolean {
  return (
    a.housePrice === b.housePrice &&
    a.housePriceCurrency === b.housePriceCurrency &&
    a.commissionPercent === b.commissionPercent &&
    a.vatRatePercent === b.vatRatePercent &&
    a.commissionGrossCurrency === b.commissionGrossCurrency &&
    a.ownerReceivesCurrency === b.ownerReceivesCurrency &&
    a.breakdownOpen === b.breakdownOpen
  );
}

export function RealtorCommissionVatCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RealtorCommissionVatInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<RealtorCommissionVatInput>(() => defaults);
  const [errors, setErrors] = React.useState<RealtorCommissionVatFieldErrors>({});
  const [result, setResult] = React.useState<RealtorCommissionVatResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateRealtorCommissionVatInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: RealtorCommissionVatInput) => {
    const validation = validateRealtorCommissionVatInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateRealtorCommissionVatInput(fresh, rates);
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
  const houseSymbol = getCurrencySymbol(input.housePriceCurrency);
  const grossSymbol = getCurrencySymbol(
    result?.commissionGrossCurrency ?? input.commissionGrossCurrency
  );
  const ownerSymbol = getCurrencySymbol(
    result?.ownerReceivesCurrency ?? input.ownerReceivesCurrency
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `House price: ${houseSymbol}${input.housePrice}`,
        `Commission: ${input.commissionPercent}% (VAT-exclusive)`,
        `VAT rate: ${input.vatRatePercent}%`,
        `Commission gross: ${grossSymbol}${result.formattedCommissionGross}`,
        `Owner receives: ${ownerSymbol}${result.formattedOwnerReceives}`,
        `Net commission: ${houseSymbol}${result.formattedNetCommission}`,
        `VAT amount: ${houseSymbol}${result.formattedVatAmount}`,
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
        <RealtorCommissionVatForm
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
