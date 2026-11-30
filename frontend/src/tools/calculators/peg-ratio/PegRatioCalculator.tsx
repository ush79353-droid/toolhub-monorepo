'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatPegMoney } from './calculation';
import { PegRatioForm } from './PegRatioForm';
import { PegRatioResults } from './PegRatioResults';
import {
  createDefaultInput,
  createEmptyInput,
  type PegRatioFieldErrors,
  type PegRatioInput,
  type PegRatioResult,
} from './types';
import { validatePegRatioInput } from './validation';

function inputsEqual(a: PegRatioInput, b: PegRatioInput): boolean {
  return (
    a.pricePerShare === b.pricePerShare &&
    a.earningsPerShare === b.earningsPerShare &&
    a.calculateEps === b.calculateEps &&
    a.netEarnings === b.netEarnings &&
    a.outstandingShares === b.outstandingShares &&
    a.retentionRate === b.retentionRate &&
    a.returnOnEquity === b.returnOnEquity &&
    a.currency === b.currency
  );
}

export function PegRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PegRatioInput>(() => defaults);
  const [input, setInput] = React.useState<PegRatioInput>(() => defaults);
  const [errors, setErrors] = React.useState<PegRatioFieldErrors>({});
  const [result, setResult] = React.useState<PegRatioResult | null>(() =>
    validatePegRatioInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PegRatioInput) => {
    const validation = validatePegRatioInput(next);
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
    const validation = validatePegRatioInput(fresh);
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
  const shareable = result != null && result.pegRatio != null;

  const money = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isFinite(n)
      ? `${symbol}${formatPegMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Price per Share: ${money(input.pricePerShare)}`,
        `Earnings per Share: ${result!.formattedEps ?? '; '}`,
        `P/E Ratio: ${result!.formattedPeRatio ?? '; '}`,
        '',
        `Retention Rate: ${input.retentionRate}%`,
        `Return on Equity: ${input.returnOnEquity}%`,
        `Earnings Growth: ${result!.formattedGrowth ?? '; '}`,
        '',
        `PEG Ratio: ${result!.formattedPeg ?? '; '}`,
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
            Price/earnings-to-growth (PEG) from P/E and estimated growth.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PegRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <PegRatioResults result={result} />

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
