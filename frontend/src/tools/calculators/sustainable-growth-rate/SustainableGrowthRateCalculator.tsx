'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatSgrMoney } from './calculation';
import { SustainableGrowthRateForm } from './SustainableGrowthRateForm';
import { SustainableGrowthRateResults } from './SustainableGrowthRateResults';
import {
  createDefaultInput,
  createEmptyInput,
  type SustainableGrowthRateFieldErrors,
  type SustainableGrowthRateInput,
  type SustainableGrowthRateResult,
} from './types';
import { validateSustainableGrowthRateInput } from './validation';

function inputsEqual(
  a: SustainableGrowthRateInput,
  b: SustainableGrowthRateInput
): boolean {
  return (
    a.mode === b.mode &&
    a.netIncome === b.netIncome &&
    a.dividendsPaid === b.dividendsPaid &&
    a.shareholdersEquity === b.shareholdersEquity &&
    a.useAverageEquity === b.useAverageEquity &&
    a.beginningEquity === b.beginningEquity &&
    a.endingEquity === b.endingEquity &&
    a.roePercent === b.roePercent &&
    a.retentionPercent === b.retentionPercent &&
    a.currency === b.currency
  );
}

export function SustainableGrowthRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<SustainableGrowthRateInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<SustainableGrowthRateInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<SustainableGrowthRateFieldErrors>({});
  const [result, setResult] =
    React.useState<SustainableGrowthRateResult | null>(() =>
      validateSustainableGrowthRateInput(defaults).result
    );
  const [shared, setShared] = React.useState(false);

  const apply = (next: SustainableGrowthRateInput) => {
    const validation = validateSustainableGrowthRateInput(next);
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
    const validation = validateSustainableGrowthRateInput(fresh);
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
      ? `${symbol}${formatSgrMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        ...(result!.usedDirectInputs
          ? [
              `ROE: ${result!.formattedRoe}`,
              `Retention Ratio: ${result!.formattedRetention}`,
            ]
          : [
              `Net Income: ${money(input.netIncome)}`,
              `Dividends Paid: ${money(input.dividendsPaid)}`,
              result!.formattedRetainedEarnings
                ? `Retained Earnings: ${result!.formattedRetainedEarnings}`
                : null,
              `Retention Ratio: ${result!.formattedRetention}`,
              '',
              input.useAverageEquity
                ? `Beginning Equity: ${money(input.beginningEquity)}`
                : `Shareholders' Equity: ${money(input.shareholdersEquity)}`,
              input.useAverageEquity
                ? `Ending Equity: ${money(input.endingEquity)}`
                : null,
              `Return on Equity: ${result!.formattedRoe}`,
            ]),
        '',
        `Sustainable Growth Rate: ${result!.formattedSgr}`,
        '',
        'Formula:',
        'SGR = ROE × Retention Ratio',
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
            Sustainable growth rate (SGR) from ROE × retention.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SustainableGrowthRateForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <SustainableGrowthRateResults result={result} />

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
