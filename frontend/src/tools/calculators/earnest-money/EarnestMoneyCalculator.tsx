'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { EarnestMoneyForm } from './EarnestMoneyForm';
import { EarnestMoneyResults } from './EarnestMoneyResults';
import {
  createDefaultInput,
  type EarnestMoneyFieldErrors,
  type EarnestMoneyInput,
  type EarnestMoneyResult,
} from './types';
import { validateEarnestMoneyInput } from './validation';

function inputsEqual(a: EarnestMoneyInput, b: EarnestMoneyInput): boolean {
  return (
    a.mode === b.mode &&
    a.propertyPrice === b.propertyPrice &&
    a.earnestMoneyPercentage === b.earnestMoneyPercentage &&
    a.earnestMoneyAmount === b.earnestMoneyAmount &&
    a.currency === b.currency
  );
}

export function EarnestMoneyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<EarnestMoneyInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<EarnestMoneyInput>(() => defaults);
  const [errors, setErrors] = React.useState<EarnestMoneyFieldErrors>({});
  const [result, setResult] = React.useState<EarnestMoneyResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: EarnestMoneyInput) => {
    const validation = validateEarnestMoneyInput(next);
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
    const validation = validateEarnestMoneyInput(fresh);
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
        `Property price: ${symbol}${result.formattedPropertyPrice} ${result.currency}`,
        `Earnest money percentage: ${result.formattedEarnestMoneyPercentage}%`,
        `Earnest money needed: ${symbol}${result.formattedEarnestMoneyAmount} ${result.currency}`,
        'Formula: Earnest Money = Property Price × (Percentage / 100)',
        'Estimate only; deposit terms depend on the purchase agreement and local practice.',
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
            Estimate an earnest money deposit from price and percentage, or
            reverse-solve percentage or property price.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EarnestMoneyForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <EarnestMoneyResults result={result} />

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
