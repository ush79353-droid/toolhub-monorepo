'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatUbMoney } from './calculation';
import { UnleveredBetaForm } from './UnleveredBetaForm';
import { UnleveredBetaResults } from './UnleveredBetaResults';
import {
  createDefaultInput,
  createEmptyInput,
  type UnleveredBetaFieldErrors,
  type UnleveredBetaInput,
  type UnleveredBetaResult,
} from './types';
import { validateUnleveredBetaInput } from './validation';

function inputsEqual(a: UnleveredBetaInput, b: UnleveredBetaInput): boolean {
  return (
    a.taxRateMode === b.taxRateMode &&
    a.netIncome === b.netIncome &&
    a.preTaxIncome === b.preTaxIncome &&
    a.manualTaxRate === b.manualTaxRate &&
    a.totalDebt === b.totalDebt &&
    a.shareholdersEquity === b.shareholdersEquity &&
    a.leveredBeta === b.leveredBeta &&
    a.currency === b.currency
  );
}

export function UnleveredBetaCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<UnleveredBetaInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<UnleveredBetaInput>(() => defaults);
  const [errors, setErrors] = React.useState<UnleveredBetaFieldErrors>({});
  const [result, setResult] = React.useState<UnleveredBetaResult | null>(() =>
    validateUnleveredBetaInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: UnleveredBetaInput) => {
    const validation = validateUnleveredBetaInput(next);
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
    const validation = validateUnleveredBetaInput(fresh);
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
      ? `${symbol}${formatUbMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        ...(input.taxRateMode === 'calculated'
          ? [
              `Net Income: ${money(input.netIncome)}`,
              `Pre-Tax Income: ${money(input.preTaxIncome)}`,
            ]
          : [`Manual Tax Rate: ${input.manualTaxRate}%`]),
        `Corporate Tax Rate: ${result!.formattedTaxRate}`,
        '',
        `Total Debt: ${money(input.totalDebt)}`,
        `Shareholders' Equity: ${money(input.shareholdersEquity)}`,
        `Debt-to-Equity Ratio: ${result!.formattedDebtToEquity}`,
        '',
        `Levered Beta: ${result!.formattedLeveredBeta}`,
        `Unlevered Beta: ${result!.formattedUnleveredBeta}`,
        '',
        'Formula:',
        'Unlevered Beta = Levered Beta / [1 + (1 − Tax Rate) × D/E]',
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
            Unlevered (asset) beta from equity beta, tax, and D/E.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <UnleveredBetaForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <UnleveredBetaResults result={result} />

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
