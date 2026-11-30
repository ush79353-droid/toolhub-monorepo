'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { GoodwillForm } from './GoodwillForm';
import { GoodwillResults } from './GoodwillResults';
import {
  createDefaultInput,
  type GoodwillFieldErrors,
  type GoodwillInput,
  type GoodwillResult,
} from './types';
import { validateGoodwillInput } from './validation';

function inputsEqual(a: GoodwillInput, b: GoodwillInput): boolean {
  return (
    a.purchasePrice === b.purchasePrice &&
    a.fairValueOfAssets === b.fairValueOfAssets &&
    a.fairValueOfLiabilities === b.fairValueOfLiabilities &&
    a.currency === b.currency
  );
}

export function GoodwillCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<GoodwillInput>(() => defaults);
  const [input, setInput] = React.useState<GoodwillInput>(() => defaults);
  const [errors, setErrors] = React.useState<GoodwillFieldErrors>({});
  const [result, setResult] = React.useState<GoodwillResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GoodwillInput) => {
    const validation = validateGoodwillInput(next);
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
    const validation = validateGoodwillInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = Boolean(result);
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Purchase price: ${symbol}${result!.formattedPurchasePrice}`,
        `Net identifiable assets: ${symbol}${result!.formattedNetIdentifiableAssets}`,
        `Goodwill: ${symbol}${result!.formattedGoodwill}`,
        result!.formattedBargainPurchaseDifference
          ? `Potential bargain purchase: ${symbol}${result!.formattedBargainPurchaseDifference}`
          : null,
        'Formula: Goodwill = P − (A − L)',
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
            Simplified acquisition goodwill = Purchase price − net identifiable
            assets.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GoodwillForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <GoodwillResults result={result} />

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
