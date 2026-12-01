'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatIvMoney } from './calculation';
import { IntrinsicValueForm } from './IntrinsicValueForm';
import { IntrinsicValueResults } from './IntrinsicValueResults';
import {
  createDefaultInput,
  createEmptyInput,
  type IntrinsicValueFieldErrors,
  type IntrinsicValueInput,
  type IntrinsicValueResult,
} from './types';
import { validateIntrinsicValueInput } from './validation';

function inputsEqual(a: IntrinsicValueInput, b: IntrinsicValueInput): boolean {
  return (
    a.earningsPerShare === b.earningsPerShare &&
    a.expectedGrowthRate === b.expectedGrowthRate &&
    a.corporateBondYield === b.corporateBondYield &&
    a.currentMarketPrice === b.currentMarketPrice &&
    a.currency === b.currency
  );
}

export function IntrinsicValueCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<IntrinsicValueInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<IntrinsicValueInput>(() => defaults);
  const [errors, setErrors] = React.useState<IntrinsicValueFieldErrors>({});
  const [result, setResult] = React.useState<IntrinsicValueResult | null>(() =>
    validateIntrinsicValueInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: IntrinsicValueInput) => {
    const validation = validateIntrinsicValueInput(next);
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
    const validation = validateIntrinsicValueInput(fresh);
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
  const shareable = result != null;

  const money = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isFinite(n)
      ? `${symbol}${formatIvMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Earnings per Share: ${money(input.earningsPerShare)}`,
        `Expected Growth Rate: ${input.expectedGrowthRate}%`,
        `Corporate Bond Yield: ${input.corporateBondYield}%`,
        `Estimated Intrinsic Value: ${result!.formattedIntrinsicValue}`,
        ...(input.currentMarketPrice.trim()
          ? [
              `Current Market Price: ${money(input.currentMarketPrice)}`,
              `Margin of Safety: ${result!.formattedMarginOfSafety ?? '; '}`,
            ]
          : []),
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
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
            Adjusted Benjamin Graham intrinsic value and margin of safety.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <IntrinsicValueForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <IntrinsicValueResults result={result} />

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
