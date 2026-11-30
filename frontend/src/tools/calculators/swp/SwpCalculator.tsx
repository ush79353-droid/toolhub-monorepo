'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { SwpForm } from './SwpForm';
import { SwpResults } from './SwpResults';
import {
  createDefaultInput,
  createEmptyInput,
  type SwpFieldErrors,
  type SwpInput,
  type SwpResult,
} from './types';
import { validateSwpInput } from './validation';

function inputsEqual(a: SwpInput, b: SwpInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function SwpCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<SwpInput>(() => initial);
  const [input, setInput] = React.useState<SwpInput>(() => initial);
  const [errors, setErrors] = React.useState<SwpFieldErrors>({});
  const [result, setResult] = React.useState<SwpResult | null>(() =>
    validateSwpInput(initial).result
  );
  const [specOpen, setSpecOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);

  const apply = (next: SwpInput) => {
    const validation = validateSwpInput(next);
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
    const validation = validateSwpInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setSpecOpen(true);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput(input.currency));
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.summaryMessage,
        `Opening: ${result.formattedOpening}`,
        `Withdrawal: ${result.formattedWithdrawal}`,
        `Total withdrawal: ${result.formattedTotalWithdrawal}`,
        `Total return: ${result.formattedTotalReturn}`,
        `Withdrawals: ${result.numberOfWithdrawals}`,
        `Last: ${result.lastWithdrawalDate}`,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ].join('\n')
    : '';

  return (
    <div className={`space-y-4 ${className}`}>
      {!isEmbed && headerActions ? (
        <div className="flex justify-end">{headerActions}</div>
      ) : null}

      <SwpForm
        input={input}
        errors={errors}
        specOpen={specOpen}
        onSpecOpenChange={setSpecOpen}
        onChange={apply}
        onCurrencyChange={handleCurrencyChange}
      />

      <SwpResults result={result} />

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
  );
}
