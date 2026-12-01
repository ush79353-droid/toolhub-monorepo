'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { MarginCallForm } from './MarginCallForm';
import { FUTURES_CONTRACT_OPTIONS } from './types';
import {
  createDefaultInput,
  type MarginCallFieldErrors,
  type MarginCallInput,
  type MarginCallResult,
} from './types';
import { validateMarginCallInput } from './validation';

const FX_NOTE =
  'Each money field has its own currency. Mixed currencies normalize into the initial-deposit currency before P/L and margin totals. Contract counts, ticks, and point prices never convert.';

function inputsEqual(a: MarginCallInput, b: MarginCallInput): boolean {
  return (
    a.initialDeposit === b.initialDeposit &&
    a.initialDepositCurrency === b.initialDepositCurrency &&
    a.initialMarginPerContract === b.initialMarginPerContract &&
    a.initialMarginCurrency === b.initialMarginCurrency &&
    a.maintenanceMarginPerContract === b.maintenanceMarginPerContract &&
    a.maintenanceMarginCurrency === b.maintenanceMarginCurrency &&
    a.numberOfContracts === b.numberOfContracts &&
    a.tradingDirection === b.tradingDirection &&
    a.futuresContract === b.futuresContract &&
    a.tickValue === b.tickValue &&
    a.tickValueCurrency === b.tickValueCurrency &&
    a.ticksPerPoint === b.ticksPerPoint &&
    a.pointValueCurrency === b.pointValueCurrency &&
    a.buyingPrice === b.buyingPrice &&
    a.sellingPrice === b.sellingPrice &&
    a.profitLossCurrency === b.profitLossCurrency
  );
}

export function MarginCallCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateMarginCallInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<MarginCallInput>(() => defaults);
  const [input, setInput] = React.useState<MarginCallInput>(() => defaults);
  const [errors, setErrors] = React.useState<MarginCallFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<MarginCallResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: MarginCallInput) => {
    setInput(next);
    const validation = validateMarginCallInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMarginCallInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const contractLabel =
    FUTURES_CONTRACT_OPTIONS.find((o) => o.id === input.futuresContract)?.label ??
    input.futuresContract;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Direction: ${input.tradingDirection}`,
        `Contract: ${contractLabel}`,
        `Tick value: ${getCurrencySymbol(input.tickValueCurrency)}${input.tickValue}`,
        `Ticks per point: ${input.ticksPerPoint}`,
        `Point value: ${getCurrencySymbol(input.pointValueCurrency)}${result.formattedPointValue}`,
        `Buy / sell: ${input.buyingPrice || '; '} / ${input.sellingPrice || '; '} points`,
        `Points: ${result.formattedNumberOfPoints || '; '}`,
        `P/L: ${getCurrencySymbol(input.profitLossCurrency)}${result.formattedProfitLoss || '; '}`,
        `Contracts: ${input.numberOfContracts || '; '}`,
        result.formattedAccountEquity
          ? `Equity: ${getCurrencySymbol(result.accountCurrency)}${result.formattedAccountEquity}`
          : null,
        result.formattedTotalMaintenanceMargin
          ? `Maintenance: ${getCurrencySymbol(result.accountCurrency)}${result.formattedTotalMaintenanceMargin}`
          : null,
        result.formattedAccountEquity
          ? `Margin call: ${result.isMarginCall ? 'Yes' : 'No'}`
          : null,
        currencyNote,
      ]
        .filter(Boolean)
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MarginCallForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
