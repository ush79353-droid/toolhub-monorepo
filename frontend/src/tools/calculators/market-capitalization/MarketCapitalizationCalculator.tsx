'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatMarketCapMoney, formatShareCount } from './calculation';
import { MarketCapForm } from './MarketCapForm';
import { MarketCapResults } from './MarketCapResults';
import {
  createDefaultInput,
  createEmptyInput,
  type MarketCapitalizationFieldErrors,
  type MarketCapitalizationInput,
  type MarketCapitalizationResult,
} from './types';
import { validateMarketCapitalizationInput } from './validation';

function inputsEqual(
  a: MarketCapitalizationInput,
  b: MarketCapitalizationInput
): boolean {
  return (
    a.sharePrice === b.sharePrice &&
    a.outstandingShares === b.outstandingShares &&
    a.currency === b.currency
  );
}

export function MarketCapitalizationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MarketCapitalizationInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MarketCapitalizationInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<MarketCapitalizationFieldErrors>({});
  const [result, setResult] =
    React.useState<MarketCapitalizationResult | null>(() =>
      validateMarketCapitalizationInput(defaults).result
    );
  const [shared, setShared] = React.useState(false);

  const apply = (next: MarketCapitalizationInput) => {
    const validation = validateMarketCapitalizationInput(next);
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
    const validation = validateMarketCapitalizationInput(fresh);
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
      ? `${symbol}${formatMarketCapMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const sharesLabel = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isSafeInteger(n) ? formatShareCount(n) : raw;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Share Price: ${money(input.sharePrice)}`,
        `Outstanding Shares: ${sharesLabel(input.outstandingShares)}`,
        `Market Capitalization: ${result!.formattedMarketCap} (${result!.compactMarketCap})`,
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
            Equity market capitalization from share price and outstanding shares.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MarketCapForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <MarketCapResults result={result} />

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
