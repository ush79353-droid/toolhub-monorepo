'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { RothIraForm } from './RothIraForm';
import { RothIraResults } from './RothIraResults';
import {
  createDefaultInput,
  createEmptyInput,
  type RothIraFieldErrors,
  type RothIraInput,
  type RothIraResult,
} from './types';
import { validateRothIraInput } from './validation';

function inputsEqual(a: RothIraInput, b: RothIraInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function RothIraCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RothIraInput>(() => initial);
  const [input, setInput] = React.useState<RothIraInput>(() => initial);
  const [errors, setErrors] = React.useState<RothIraFieldErrors>({});
  const [result, setResult] = React.useState<RothIraResult | null>(() =>
    validateRothIraInput(initial).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: RothIraInput) => {
    const validation = validateRothIraInput(next);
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
    const validation = validateRothIraInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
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
        `Rule year: ${result.ruleYear}`,
        `MAGI: ${result.magi}`,
        `Max contribution: ${result.formattedMaxContribution}`,
        `Eligible: ${result.formattedEligible}`,
        `Eligible after-tax: ${result.formattedEligibleAfterTax}`,
        `Balance at retirement: ${result.formattedBalance}`,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ].join('\n')
    : '';

  return (
    <div className={`space-y-4 ${className}`}>
      {!isEmbed && headerActions ? (
        <div className="flex justify-end">{headerActions}</div>
      ) : null}

      <RothIraForm
        input={input}
        errors={errors}
        result={result}
        onChange={apply}
        onCurrencyChange={handleCurrencyChange}
      />

      <RothIraResults result={result} />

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
