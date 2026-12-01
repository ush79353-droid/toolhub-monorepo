'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { formatEpsAmount } from './calculation';
import { EpsGrowthForm } from './EpsGrowthForm';
import { EpsGrowthResults } from './EpsGrowthResults';
import {
  createDefaultInput,
  createEmptyInput,
  type EpsGrowthFieldErrors,
  type EpsGrowthInput,
  type EpsGrowthResult,
} from './types';
import { validateEpsGrowthInput } from './validation';

function inputsEqual(a: EpsGrowthInput, b: EpsGrowthInput): boolean {
  return (
    a.initialEps === b.initialEps &&
    a.finalEps === b.finalEps &&
    a.numberOfPeriods === b.numberOfPeriods &&
    a.currency === b.currency
  );
}

export function EarningsPerShareGrowthCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<EpsGrowthInput>(() => defaults);
  const [input, setInput] = React.useState<EpsGrowthInput>(() => defaults);
  const [errors, setErrors] = React.useState<EpsGrowthFieldErrors>({});
  const [result, setResult] = React.useState<EpsGrowthResult | null>(() =>
    validateEpsGrowthInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: EpsGrowthInput) => {
    const validation = validateEpsGrowthInput(next);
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
    const validation = validateEpsGrowthInput(fresh);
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
      ? `${symbol}${formatEpsAmount(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Initial EPS: ${money(input.initialEps)}/share`,
        `Final EPS: ${money(input.finalEps)}/share`,
        `Number of periods: ${input.numberOfPeriods}`,
        `Absolute EPS change: ${result!.formattedAbsoluteChange}/share`,
        `Total EPS growth: ${result!.formattedTotalGrowth ?? 'Unavailable'}`,
        `Annualized EPS growth (CAGR): ${result!.formattedCagr ?? 'Unavailable'}`,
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
            Total EPS growth and compound annual growth rate.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EpsGrowthForm
          input={input}
          errors={errors}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <EpsGrowthResults result={result} />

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
