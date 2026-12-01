'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { AprForm } from './AprForm';
import { AprResults } from './AprResults';
import {
  createDefaultInput,
  createEmptyInput,
  type AprFieldErrors,
  type AprInput,
  type AprResult,
} from './types';
import { validateAprInput } from './validation';

function inputsEqual(a: AprInput, b: AprInput): boolean {
  return (
    a.loanAmount === b.loanAmount &&
    a.annualInterestRate === b.annualInterestRate &&
    a.loanTerm === b.loanTerm &&
    a.loanTermUnit === b.loanTermUnit &&
    a.paymentFrequency === b.paymentFrequency &&
    a.originationFee === b.originationFee &&
    a.originationFeeType === b.originationFeeType &&
    a.otherFinanceCharges === b.otherFinanceCharges &&
    a.feeTreatment === b.feeTreatment &&
    a.currency === b.currency
  );
}

export function AprCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<AprInput>(() => defaults);
  const [input, setInput] = React.useState<AprInput>(() => defaults);
  const [errors, setErrors] = React.useState<AprFieldErrors>({});
  const [result, setResult] = React.useState<AprResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: AprInput) => {
    const validation = validateAprInput(next);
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
    const validation = validateAprInput(fresh);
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
  const shareable = result != null && result.formattedApr != null;
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `APR: ${result!.formattedApr}%`,
        result!.formattedEar != null
          ? `Effective annual rate: ${result!.formattedEar}%`
          : null,
        result!.formattedPeriodicPayment != null
          ? `Payment: ${symbol}${result!.formattedPeriodicPayment}`
          : null,
        result!.formattedNetProceeds != null
          ? `Net proceeds: ${symbol}${result!.formattedNetProceeds}`
          : null,
        `Frequency: ${input.paymentFrequency} · Fee treatment: ${input.feeTreatment}`,
        'Estimated cash-flow APR (not a regulatory disclosure).',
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
            Estimate APR from loan payments, fees, and net proceeds.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <AprForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <AprResults result={result} />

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
