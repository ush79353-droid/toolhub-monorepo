'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatWaccMoney } from './calculation';
import { WaccForm } from './WaccForm';
import { WaccResults } from './WaccResults';
import {
  createDefaultInput,
  createEmptyInput,
  type WaccFieldErrors,
  type WaccInput,
  type WaccResult,
} from './types';
import { validateWaccInput } from './validation';

function inputsEqual(a: WaccInput, b: WaccInput): boolean {
  return (
    a.costOfEquity === b.costOfEquity &&
    a.equity === b.equity &&
    a.costOfDebt === b.costOfDebt &&
    a.debt === b.debt &&
    a.corporateTaxRate === b.corporateTaxRate &&
    a.currency === b.currency
  );
}

export function WaccCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<WaccInput>(() => defaults);
  const [input, setInput] = React.useState<WaccInput>(() => defaults);
  const [errors, setErrors] = React.useState<WaccFieldErrors>({});
  const [result, setResult] = React.useState<WaccResult | null>(() =>
    validateWaccInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: WaccInput) => {
    const validation = validateWaccInput(next);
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
    const validation = validateWaccInput(fresh);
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
      ? `${symbol}${formatWaccMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Cost of Equity: ${input.costOfEquity}%`,
        `Equity: ${money(input.equity)}`,
        `Cost of Debt: ${input.costOfDebt}%`,
        `Debt: ${money(input.debt)}`,
        `Corporate Tax Rate: ${input.corporateTaxRate}%`,
        '',
        `Equity Weight: ${result!.formattedEquityWeight}`,
        `Debt Weight: ${result!.formattedDebtWeight}`,
        `After-Tax Cost of Debt: ${result!.formattedAfterTaxCostOfDebt}`,
        '',
        `Weighted Average Cost of Capital: ${result!.formattedWacc}`,
        '',
        'Formula:',
        'WACC = (E / (E + D)) × Re + (D / (E + D)) × Rd × (1 - T)',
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
            Weighted average cost of capital from equity, debt, and tax.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WaccForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <WaccResults result={result} />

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
