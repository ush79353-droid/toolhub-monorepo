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
import { TrueCostRealEstateCommissionForm } from './TrueCostRealEstateCommissionForm';
import {
  createDefaultInput,
  type TrueCostRealEstateCommissionFieldErrors,
  type TrueCostRealEstateCommissionInput,
  type TrueCostRealEstateCommissionResult,
} from './types';
import { validateTrueCostRealEstateCommissionInput } from './validation';

const FX_NOTE =
  'Property price and down payment each have their own currency; changing either converts that amount. Mortgage and commission results use independent display currencies. Commission rates, term, and interest rate % are never converted.';

function inputsEqual(
  a: TrueCostRealEstateCommissionInput,
  b: TrueCostRealEstateCommissionInput
): boolean {
  return (
    a.propertyPrice === b.propertyPrice &&
    a.propertyPriceCurrency === b.propertyPriceCurrency &&
    a.downPayment === b.downPayment &&
    a.downPaymentCurrency === b.downPaymentCurrency &&
    a.sellerCommissionPercent === b.sellerCommissionPercent &&
    a.buyerCommissionPercent === b.buyerCommissionPercent &&
    a.termYears === b.termYears &&
    a.termMonths === b.termMonths &&
    a.interestRatePercent === b.interestRatePercent &&
    a.loanAmountCurrency === b.loanAmountCurrency &&
    a.loanCommissionCurrency === b.loanCommissionCurrency &&
    a.monthlyPaymentCurrency === b.monthlyPaymentCurrency &&
    a.monthlyCommissionCurrency === b.monthlyCommissionCurrency &&
    a.totalPaymentsCurrency === b.totalPaymentsCurrency &&
    a.apparentCommissionCurrency === b.apparentCommissionCurrency &&
    a.commissionAmountCurrency === b.commissionAmountCurrency &&
    a.realCommissionCostCurrency === b.realCommissionCostCurrency
  );
}

export function TrueCostOfRealEstateCommissionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState(defaults);
  const [errors, setErrors] =
    React.useState<TrueCostRealEstateCommissionFieldErrors>({});
  const [result, setResult] =
    React.useState<TrueCostRealEstateCommissionResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateTrueCostRealEstateCommissionInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: TrueCostRealEstateCommissionInput) => {
    const validation = validateTrueCostRealEstateCommissionInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateTrueCostRealEstateCommissionInput(fresh, rates);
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

  const propertySymbol = getCurrencySymbol(input.propertyPriceCurrency);
  const downSymbol = getCurrencySymbol(input.downPaymentCurrency);
  const loanSymbol = getCurrencySymbol(input.loanAmountCurrency);
  const loanCommSymbol = getCurrencySymbol(input.loanCommissionCurrency);
  const monthlySymbol = getCurrencySymbol(input.monthlyPaymentCurrency);
  const monthlyCommSymbol = getCurrencySymbol(input.monthlyCommissionCurrency);
  const totalSymbol = getCurrencySymbol(input.totalPaymentsCurrency);
  const apparentSymbol = getCurrencySymbol(input.apparentCommissionCurrency);
  const amountSymbol = getCurrencySymbol(input.commissionAmountCurrency);
  const realSymbol = getCurrencySymbol(input.realCommissionCostCurrency);

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Property price: ${propertySymbol}${input.propertyPrice}`,
        `Down payment: ${downSymbol}${input.downPayment}`,
        `Seller’s commission: ${input.sellerCommissionPercent}%`,
        `Buyer’s commission: ${input.buyerCommissionPercent}%`,
        `Term: ${input.termYears} yrs ${input.termMonths} mos`,
        `Interest rate: ${input.interestRatePercent}%/yr`,
        `Loan amount: ${loanSymbol}${result.formattedLoanAmount}`,
        `Loan commission share: ${loanCommSymbol}${result.formattedLoanCommission}`,
        `Monthly payment: ${monthlySymbol}${result.formattedMonthlyPayment}`,
        `Monthly commission share: ${monthlyCommSymbol}${result.formattedMonthlyCommission}`,
        `Total payments: ${totalSymbol}${result.formattedTotalPayments}`,
        `Apparent commission: ${apparentSymbol}${result.formattedApparentCommission}`,
        `Commission amount: ${amountSymbol}${result.formattedCommissionAmount}`,
        `Real commission cost: ${realSymbol}${result.formattedRealCommissionCost}`,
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
        <TrueCostRealEstateCommissionForm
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
