'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { HomeAffordabilityForm } from './HomeAffordabilityForm';
import { HomeAffordabilityResults } from './HomeAffordabilityResults';
import {
  createDefaultInput,
  type HomeAffordabilityFieldErrors,
  type HomeAffordabilityInput,
  type HomeAffordabilityResult,
} from './types';
import { validateHomeAffordabilityInput } from './validation';

function inputsEqual(
  a: HomeAffordabilityInput,
  b: HomeAffordabilityInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HomeAffordabilityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<HomeAffordabilityInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<HomeAffordabilityInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<HomeAffordabilityFieldErrors>({});
  const [result, setResult] = React.useState<HomeAffordabilityResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: HomeAffordabilityInput) => {
    const validation = validateHomeAffordabilityInput(next);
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
    const validation = validateHomeAffordabilityInput(fresh);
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
        `Affordable home price: ${symbol}${result.formattedHomePrice} ${result.currency}`,
        `Loan amount: ${symbol}${result.formattedLoanAmount}`,
        `Down payment: ${symbol}${result.formattedDownPayment}`,
        `Total monthly housing: ${symbol}${result.formattedTotalHousing}`,
        `Housing budget: ${symbol}${result.formattedBudget}`,
        'Estimate only; not a mortgage preapproval.',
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
            Estimate an affordable home price from payment budget or income and
            DTI, including taxes, insurance, and HOA.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HomeAffordabilityForm
          input={input}
          errors={errors}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <HomeAffordabilityResults result={result} />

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
