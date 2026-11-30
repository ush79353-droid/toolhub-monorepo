'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatRoaMoney } from './calculation';
import { ReturnOnAssetsForm } from './ReturnOnAssetsForm';
import { ReturnOnAssetsResults } from './ReturnOnAssetsResults';
import {
  createDefaultInput,
  createEmptyInput,
  type ReturnOnAssetsFieldErrors,
  type ReturnOnAssetsInput,
  type ReturnOnAssetsResult,
} from './types';
import { validateReturnOnAssetsInput } from './validation';

function inputsEqual(
  a: ReturnOnAssetsInput,
  b: ReturnOnAssetsInput
): boolean {
  return (
    a.netIncome === b.netIncome &&
    a.totalAssets === b.totalAssets &&
    a.useAverageAssets === b.useAverageAssets &&
    a.beginningAssets === b.beginningAssets &&
    a.endingAssets === b.endingAssets &&
    a.currency === b.currency
  );
}

export function ReturnOnAssetsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<ReturnOnAssetsInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<ReturnOnAssetsInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<ReturnOnAssetsFieldErrors>({});
  const [result, setResult] = React.useState<ReturnOnAssetsResult | null>(() =>
    validateReturnOnAssetsInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: ReturnOnAssetsInput) => {
    const validation = validateReturnOnAssetsInput(next);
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
    const validation = validateReturnOnAssetsInput(fresh);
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
      ? `${symbol}${formatRoaMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Net Income: ${money(input.netIncome)}`,
        input.useAverageAssets
          ? `Beginning Assets: ${money(input.beginningAssets)}`
          : `Total Assets: ${money(input.totalAssets)}`,
        input.useAverageAssets
          ? `Ending Assets: ${money(input.endingAssets)}`
          : null,
        input.useAverageAssets
          ? `Average Total Assets: ${result!.formattedAssetBase}`
          : null,
        '',
        `Return on Assets: ${result!.formattedRoa}`,
        '',
        'Formula:',
        'ROA = (Net Income / Total Assets) × 100',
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
            Return on assets (ROA) from net income and assets.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ReturnOnAssetsForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <ReturnOnAssetsResults result={result} />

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
