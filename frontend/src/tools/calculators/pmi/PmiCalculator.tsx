'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { PmiForm } from './PmiForm';
import { PmiResults } from './PmiResults';
import {
  createDefaultInput,
  type PmiFieldErrors,
  type PmiInput,
  type PmiResult,
} from './types';
import { validatePmiInput } from './validation';

function inputsEqual(a: PmiInput, b: PmiInput): boolean {
  return (
    a.homePrice === b.homePrice &&
    a.downPaymentMode === b.downPaymentMode &&
    a.downPaymentAmount === b.downPaymentAmount &&
    a.downPaymentPercentage === b.downPaymentPercentage &&
    a.annualPmiRate === b.annualPmiRate &&
    a.currency === b.currency
  );
}

export function PmiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PmiInput>(() => defaults);
  const [input, setInput] = React.useState<PmiInput>(() => defaults);
  const [errors, setErrors] = React.useState<PmiFieldErrors>({});
  const [result, setResult] = React.useState<PmiResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: PmiInput) => {
    const validation = validatePmiInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validatePmiInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Monthly PMI: ${symbol}${result.formattedMonthlyPmi} ${result.currency}`,
        `Annual PMI: ${symbol}${result.formattedAnnualPmi} ${result.currency}`,
        `Mortgage amount: ${symbol}${result.formattedMortgageAmount} ${result.currency}`,
        `LTV: ${result.formattedLoanToValueRatio}%`,
        `Annual rate (assumed): ${result.formattedAnnualPmiRate}%`,
        result.applicabilityMessage,
        'Formula: Annual PMI = Loan × Rate/100; Monthly PMI = Annual/12',
        'Estimate only; not a lender quote or FHA MIP calculation.',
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
          <p className="text-xs font-normal text-muted-foreground">
            Estimate annual and monthly private mortgage insurance from home
            price, down payment, and an assumed annual PMI rate.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PmiForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <PmiResults result={result} />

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
