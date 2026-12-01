'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { BlackFridayForm } from './BlackFridayForm';
import { BlackFridayResults } from './BlackFridayResults';
import {
  createEmptyInput,
  createExampleInput,
  type BlackFridayFieldErrors,
  type BlackFridayInput,
  type BlackFridayResult,
} from './types';
import { validateBlackFridayInput } from './validation';

function inputsEqual(a: BlackFridayInput, b: BlackFridayInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BlackFridayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<BlackFridayInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<BlackFridayInput>(() => initial);
  const [errors, setErrors] = React.useState<BlackFridayFieldErrors>({});
  const [result, setResult] = React.useState<BlackFridayResult | null>(() =>
    validateBlackFridayInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BlackFridayInput) => {
    const validation = validateBlackFridayInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    apply({ ...input, currency });
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    const validation = validateBlackFridayInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        'Black Friday Calculator',
        '',
        `Original price: ${result!.formattedOriginal}`,
        `Discount amount: ${result!.formattedDiscountAmount}`,
        `Discounted price: ${result!.formattedDiscounted}`,
        result!.applySalesTax
          ? `Sales tax (${result!.salesTaxRate}%): ${result!.formattedTax}`
          : 'Sales tax: not applied',
        `Final price: ${result!.formattedFinal}`,
        `Savings before tax: ${result!.formattedSavings}`,
        `Effective discount: ${result!.formattedEffectivePct}`,
        '',
        result!.formulaBreakdown,
        '',
        result!.interpretation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ].join('\n')
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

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
            Sale price, savings, and optional sales tax.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BlackFridayForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={() => apply(createExampleInput())}
        />
        <BlackFridayResults result={result} />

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
