'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { CallOptionForm } from './CallOptionForm';
import { CallOptionResults } from './CallOptionResults';
import {
  createDefaultInput,
  createEmptyInput,
  type CallOptionFieldErrors,
  type CallOptionInput,
  type CallOptionResult,
} from './types';
import { validateCallOptionInput } from './validation';

function inputsEqual(a: CallOptionInput, b: CallOptionInput): boolean {
  return (
    a.mode === b.mode &&
    a.assetPrice === b.assetPrice &&
    a.strikePrice === b.strikePrice &&
    a.optionPrice === b.optionPrice &&
    a.contracts === b.contracts &&
    a.currency === b.currency
  );
}

export function CallOptionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CallOptionInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CallOptionInput>(() => defaults);
  const [errors, setErrors] = React.useState<CallOptionFieldErrors>({});
  const [result, setResult] = React.useState<CallOptionResult | null>(() =>
    validateCallOptionInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: CallOptionInput) => {
    const validation = validateCallOptionInput(next);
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
    const validation = validateCallOptionInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency, input.mode);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleLoadExample = () => {
    const example = createDefaultInput();
    example.currency = input.currency;
    apply(example);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Mode: ${result!.mode === 'call' ? 'Call' : 'Put'}`,
        `Asset/target: ${result!.assetPrice}`,
        `Strike: ${result!.strikePrice}`,
        `Premium/share: ${result!.optionPrice}`,
        `Contracts: ${result!.contracts}`,
        `Total premium: ${result!.formattedTotalPremiumCost}`,
        `Break-even: ${result!.formattedBreakEvenPrice}`,
        `P/L at asset/target: ${result!.formattedProfitLossAtAsset}`,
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
            Call or put total premium, break-even, and P/L at a target price.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CallOptionForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={handleLoadExample}
        />

        <CallOptionResults result={result} />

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
