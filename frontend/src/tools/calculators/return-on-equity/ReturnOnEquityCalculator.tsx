'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatRoeMoney } from './calculation';
import { ReturnOnEquityForm } from './ReturnOnEquityForm';
import { ReturnOnEquityResults } from './ReturnOnEquityResults';
import {
  createDefaultInput,
  createEmptyInput,
  type ReturnOnEquityFieldErrors,
  type ReturnOnEquityInput,
  type ReturnOnEquityResult,
} from './types';
import { validateReturnOnEquityInput } from './validation';

function inputsEqual(
  a: ReturnOnEquityInput,
  b: ReturnOnEquityInput
): boolean {
  return (
    a.netProfit === b.netProfit &&
    a.shareholdersEquity === b.shareholdersEquity &&
    a.useAverageEquity === b.useAverageEquity &&
    a.beginningEquity === b.beginningEquity &&
    a.endingEquity === b.endingEquity &&
    a.currency === b.currency
  );
}

export function ReturnOnEquityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<ReturnOnEquityInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<ReturnOnEquityInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<ReturnOnEquityFieldErrors>({});
  const [result, setResult] = React.useState<ReturnOnEquityResult | null>(() =>
    validateReturnOnEquityInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: ReturnOnEquityInput) => {
    const validation = validateReturnOnEquityInput(next);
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
    const validation = validateReturnOnEquityInput(fresh);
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
      ? `${symbol}${formatRoeMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Net Profit: ${money(input.netProfit)}`,
        input.useAverageEquity
          ? `Beginning Equity: ${money(input.beginningEquity)}`
          : `Shareholders' Equity: ${money(input.shareholdersEquity)}`,
        input.useAverageEquity
          ? `Ending Equity: ${money(input.endingEquity)}`
          : null,
        input.useAverageEquity
          ? `Average Shareholders' Equity: ${result!.formattedEquityBase}`
          : null,
        '',
        `Return on Equity: ${result!.formattedRoe}`,
        '',
        'Formula:',
        "ROE = (Net Profit / Shareholders' Equity) × 100",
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
            Return on equity (ROE) from net profit and equity.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ReturnOnEquityForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <ReturnOnEquityResults result={result} />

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
