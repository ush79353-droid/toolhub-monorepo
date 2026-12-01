'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatPbMoney } from './calculation';
import { PriceToBookForm } from './PriceToBookForm';
import { PriceToBookResults } from './PriceToBookResults';
import {
  createDefaultInput,
  createEmptyInput,
  type PriceToBookFieldErrors,
  type PriceToBookInput,
  type PriceToBookResult,
} from './types';
import { validatePriceToBookInput } from './validation';

function inputsEqual(a: PriceToBookInput, b: PriceToBookInput): boolean {
  return (
    a.totalStockholderEquity === b.totalStockholderEquity &&
    a.preferredEquity === b.preferredEquity &&
    a.commonSharesOutstanding === b.commonSharesOutstanding &&
    a.sharePrice === b.sharePrice &&
    a.goodwill === b.goodwill &&
    a.otherIntangibleAssets === b.otherIntangibleAssets &&
    a.showTangible === b.showTangible &&
    a.currency === b.currency
  );
}

export function PriceToBookRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PriceToBookInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PriceToBookInput>(() => defaults);
  const [errors, setErrors] = React.useState<PriceToBookFieldErrors>({});
  const [result, setResult] = React.useState<PriceToBookResult | null>(() =>
    validatePriceToBookInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PriceToBookInput) => {
    const validation = validatePriceToBookInput(next);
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
    const validation = validatePriceToBookInput(fresh);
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
      ? `${symbol}${formatPbMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Total Stockholder Equity: ${money(input.totalStockholderEquity)}`,
        `Preferred Equity: ${money(input.preferredEquity)}`,
        `Common Book Equity: ${result!.formattedCommonBookEquity}`,
        '',
        `Shares Outstanding: ${input.commonSharesOutstanding}`,
        `Share Price: ${money(input.sharePrice)}`,
        '',
        `Book Value per Share: ${result!.formattedBvps}`,
        `Price to Book Ratio: ${result!.formattedPb ?? '; '}`,
        ...(input.showTangible && result!.formattedTangibleEquity
          ? [
              '',
              `Goodwill: ${money(input.goodwill)}`,
              `Other Intangible Assets: ${money(input.otherIntangibleAssets)}`,
              `Tangible Common Equity: ${result!.formattedTangibleEquity}`,
              `Tangible Book Value per Share: ${result!.formattedTbvps ?? '; '}`,
              `Price to Tangible Book Ratio: ${result!.formattedPtb ?? '; '}`,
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
            Book value per share and price-to-book from equity and share price.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PriceToBookForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <PriceToBookResults result={result} />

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
