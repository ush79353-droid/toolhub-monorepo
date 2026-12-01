'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatPeMoney } from './calculation';
import { PriceToEarningsForm } from './PriceToEarningsForm';
import { PriceToEarningsResults } from './PriceToEarningsResults';
import {
  createDefaultInput,
  createEmptyInput,
  type PriceToEarningsFieldErrors,
  type PriceToEarningsInput,
  type PriceToEarningsResult,
} from './types';
import { validatePriceToEarningsInput } from './validation';

function inputsEqual(
  a: PriceToEarningsInput,
  b: PriceToEarningsInput
): boolean {
  return (
    a.pricePerShare === b.pricePerShare &&
    a.earningsPerShare === b.earningsPerShare &&
    a.showEpsCalculator === b.showEpsCalculator &&
    a.netIncome === b.netIncome &&
    a.preferredDividends === b.preferredDividends &&
    a.weightedAverageShares === b.weightedAverageShares &&
    a.currency === b.currency
  );
}

export function PriceToEarningsRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PriceToEarningsInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PriceToEarningsInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<PriceToEarningsFieldErrors>({});
  const [result, setResult] = React.useState<PriceToEarningsResult | null>(() =>
    validatePriceToEarningsInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PriceToEarningsInput) => {
    const validation = validatePriceToEarningsInput(next);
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
    const validation = validatePriceToEarningsInput(fresh);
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
      ? `${symbol}${formatPeMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const peShareLine =
    result?.formattedPe != null
      ? `P/E Ratio: ${result.formattedPe}`
      : result?.status === 'undefined'
        ? 'P/E Ratio: Not defined'
        : result?.status === 'not-meaningful'
          ? 'P/E Ratio: N/M'
          : 'P/E Ratio;';

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Price per Share: ${money(input.pricePerShare)}`,
        `Earnings per Share: ${result!.formattedEps ?? '; '}`,
        '',
        peShareLine,
        result!.peUnavailableReason ? '' : null,
        result!.peUnavailableReason ?? null,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ]
        .filter((line) => line !== null)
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
            Price-to-earnings (P/E) from share price and EPS.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PriceToEarningsForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <PriceToEarningsResults result={result} />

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
