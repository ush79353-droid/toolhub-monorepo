'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { BalanceTransferForm } from './BalanceTransferForm';
import { BalanceTransferResults } from './BalanceTransferResults';
import {
  createDefaultInput,
  createEmptyInput,
  type BalanceTransferFieldErrors,
  type BalanceTransferInput,
  type BalanceTransferResult,
} from './types';
import { validateBalanceTransferInput } from './validation';

function inputsEqual(
  a: BalanceTransferInput,
  b: BalanceTransferInput
): boolean {
  return (
    a.mode === b.mode &&
    a.paymentStrategy === b.paymentStrategy &&
    a.currentBalance === b.currentBalance &&
    a.oldApr === b.oldApr &&
    a.monthlyPayment === b.monthlyPayment &&
    a.transferAmount === b.transferAmount &&
    a.transferFee === b.transferFee &&
    a.transferFeeType === b.transferFeeType &&
    a.promotionalApr === b.promotionalApr &&
    a.promotionalMonths === b.promotionalMonths &&
    a.regularApr === b.regularApr &&
    a.feeTreatment === b.feeTreatment &&
    a.currency === b.currency
  );
}

export function BalanceTransferCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BalanceTransferInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<BalanceTransferInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<BalanceTransferFieldErrors>({});
  const [result, setResult] =
    React.useState<BalanceTransferResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BalanceTransferInput) => {
    const validation = validateBalanceTransferInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateBalanceTransferInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = result != null && result.formattedSavings != null;
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Mode: ${input.mode}`,
        result!.formattedSavings != null
          ? `Savings / cost difference: ${symbol}${result!.formattedSavings}`
          : null,
        result!.formattedTransferFee != null
          ? `Transfer fee: ${symbol}${result!.formattedTransferFee}`
          : null,
        result!.formattedRemainingAfterPromo != null
          ? `After promo: ${symbol}${result!.formattedRemainingAfterPromo}`
          : null,
        result!.formattedEffectivePayment != null
          ? `Monthly payment: ${symbol}${result!.formattedEffectivePayment}`
          : null,
        'Monthly interest estimate; not issuer advice.',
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
            Compare keeping a balance versus a promotional transfer offer.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BalanceTransferForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <BalanceTransferResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
