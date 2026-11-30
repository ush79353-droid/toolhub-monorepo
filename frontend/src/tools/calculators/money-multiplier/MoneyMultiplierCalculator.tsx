'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MoneyMultiplierForm } from './MoneyMultiplierForm';
import { MoneyMultiplierResults } from './MoneyMultiplierResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type MoneyMultiplierFieldErrors,
  type MoneyMultiplierInput,
  type MoneyMultiplierResult,
} from './types';
import { validateMoneyMultiplierInput } from './validation';

function inputsEqual(
  a: MoneyMultiplierInput,
  b: MoneyMultiplierInput
): boolean {
  return (
    a.currency === b.currency &&
    a.checkableDeposits === b.checkableDeposits &&
    a.reserveRatio === b.reserveRatio &&
    a.bankReserves === b.bankReserves &&
    a.currencyInCirculation === b.currencyInCirculation &&
    a.reserveSource === b.reserveSource
  );
}

export function MoneyMultiplierCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MoneyMultiplierInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MoneyMultiplierInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<MoneyMultiplierFieldErrors>({});
  const [result, setResult] = React.useState<MoneyMultiplierResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: MoneyMultiplierInput) => {
    const validation = validateMoneyMultiplierInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    empty.currency = input.currency;
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        'Money Multiplier Calculator | Omega Calculators',
        '',
        `Checkable Deposits: ${result.formattedDeposits}`,
        `Reserve Ratio: ${result.formattedReserveRatio}`,
        `Bank Reserves: ${result.formattedReserves}`,
        `Currency in Circulation: ${result.formattedCurrency}`,
        '',
        `Monetary Base: ${result.formattedBase}`,
        `Money Supply: ${result.formattedSupply}`,
        '',
        `Money Multiplier: ${result.formattedMultiplier}`,
        `Simple Deposit Multiplier (1/r): ${result.formattedSimpleMd}`,
        '',
        'Formula:',
        'Money Multiplier = Money Supply / Monetary Base',
        result.formulaBreakdown,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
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
            Monetary base, money supply, and multiplier.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MoneyMultiplierForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />
        <MoneyMultiplierResults result={result} />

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
