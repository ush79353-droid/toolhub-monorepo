'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatGrahamMoney } from './calculation';
import { GrahamForm } from './GrahamForm';
import { GrahamResults } from './GrahamResults';
import {
  createDefaultInput,
  createEmptyInput,
  type GrahamNumberFieldErrors,
  type GrahamNumberInput,
  type GrahamNumberResult,
} from './types';
import { validateGrahamNumberInput } from './validation';

function inputsEqual(a: GrahamNumberInput, b: GrahamNumberInput): boolean {
  return (
    a.bookValuePerShare === b.bookValuePerShare &&
    a.earningsPerShare === b.earningsPerShare &&
    a.currentPrice === b.currentPrice &&
    a.netIncome === b.netIncome &&
    a.preferredDividends === b.preferredDividends &&
    a.weightedShares === b.weightedShares &&
    a.totalEquity === b.totalEquity &&
    a.preferredEquity === b.preferredEquity &&
    a.commonShares === b.commonShares &&
    a.currency === b.currency &&
    a.helperOpen === b.helperOpen
  );
}

export function GrahamNumberCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<GrahamNumberInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<GrahamNumberInput>(() => defaults);
  const [errors, setErrors] = React.useState<GrahamNumberFieldErrors>({});
  const [result, setResult] = React.useState<GrahamNumberResult | null>(() =>
    validateGrahamNumberInput(defaults).result
  );
  const [derivedEps, setDerivedEps] = React.useState<number | null>(null);
  const [derivedBvps, setDerivedBvps] = React.useState<number | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GrahamNumberInput) => {
    const validation = validateGrahamNumberInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    setDerivedEps(validation.derivedEps);
    setDerivedBvps(validation.derivedBvps);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleApplyEps = () => {
    if (derivedEps == null || derivedEps <= 0) return;
    apply({
      ...input,
      earningsPerShare: String(derivedEps),
    });
  };

  const handleApplyBvps = () => {
    if (derivedBvps == null || derivedBvps <= 0) return;
    apply({
      ...input,
      bookValuePerShare: String(derivedBvps),
    });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateGrahamNumberInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setDerivedEps(validation.derivedEps);
    setDerivedBvps(validation.derivedBvps);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setDerivedEps(null);
    setDerivedBvps(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = result != null;

  const money = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isFinite(n)
      ? `${symbol}${formatGrahamMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Book Value per Share: ${money(input.bookValuePerShare)}`,
        `Earnings per Share: ${money(input.earningsPerShare)}`,
        `Graham Number: ${result!.formattedGrahamNumber}`,
        ...(input.currentPrice.trim()
          ? [
              `Current Stock Price: ${money(input.currentPrice)}`,
              `Valuation: ${result!.valuationLabel ?? '; '}`,
              `Price Difference: ${result!.formattedPriceDifference ?? '; '}`,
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
            Graham Number screening valuation from EPS and BVPS.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GrahamForm
          input={input}
          errors={errors}
          result={result}
          derivedEps={derivedEps}
          derivedBvps={derivedBvps}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onApplyEps={handleApplyEps}
          onApplyBvps={handleApplyBvps}
        />

        <GrahamResults result={result} />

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
