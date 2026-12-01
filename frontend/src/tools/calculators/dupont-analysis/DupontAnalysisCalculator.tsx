'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { formatDupontMoney } from './calculation';
import { DupontAnalysisForm } from './DupontAnalysisForm';
import { DupontAnalysisResults } from './DupontAnalysisResults';
import {
  createDefaultInput,
  createEmptyInput,
  type DupontFieldErrors,
  type DupontInput,
  type DupontResult,
} from './types';
import { validateDupontInput } from './validation';

function inputsEqual(a: DupontInput, b: DupontInput): boolean {
  return (
    a.sales === b.sales &&
    a.netIncome === b.netIncome &&
    a.totalAssets === b.totalAssets &&
    a.totalEquity === b.totalEquity &&
    a.currency === b.currency
  );
}

export function DupontAnalysisCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DupontInput>(() => defaults);
  const [input, setInput] = React.useState<DupontInput>(() => defaults);
  const [errors, setErrors] = React.useState<DupontFieldErrors>({});
  const [result, setResult] = React.useState<DupontResult | null>(() =>
    validateDupontInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: DupontInput) => {
    const validation = validateDupontInput(next);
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
    const validation = validateDupontInput(fresh);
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
      ? `${symbol}${formatDupontMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Sales: ${money(input.sales)}`,
        `Net income: ${money(input.netIncome)}`,
        `Total assets: ${money(input.totalAssets)}`,
        `Total equity: ${money(input.totalEquity)}`,
        `Net profit margin: ${result!.formattedNpm}`,
        `Total asset turnover: ${result!.formattedTat}`,
        `Financial leverage: ${result!.formattedFl}`,
        `Return on equity: ${result!.formattedRoe}`,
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
            Three-factor DuPont return on equity analysis.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DupontAnalysisForm
          input={input}
          errors={errors}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <DupontAnalysisResults result={result} />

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
