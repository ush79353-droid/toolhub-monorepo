'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MpcForm } from './MpcForm';
import { MpcResults } from './MpcResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type MpcFieldErrors,
  type MpcInput,
  type MpcResult,
} from './types';
import { validateMpcInput } from './validation';

function inputsEqual(a: MpcInput, b: MpcInput): boolean {
  return (
    a.mode === b.mode &&
    a.currency === b.currency &&
    a.changeInDisposableIncome === b.changeInDisposableIncome &&
    a.changeInConsumption === b.changeInConsumption &&
    a.mpcDirect === b.mpcDirect &&
    a.autonomousConsumption === b.autonomousConsumption &&
    a.disposableIncome === b.disposableIncome &&
    a.showIncomeEqualsSpendingLine === b.showIncomeEqualsSpendingLine
  );
}

export function MpcCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MpcInput>(() => defaults);
  const [input, setInput] = React.useState<MpcInput>(() => defaults);
  const [errors, setErrors] = React.useState<MpcFieldErrors>({});
  const [result, setResult] = React.useState<MpcResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: MpcInput) => {
    const validation = validateMpcInput(next);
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
    empty.mode = input.mode;
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        'MPC Calculator | Omega Calculators',
        '',
        `Increase in Disposable Income: ${result.formattedDeltaYd}`,
        `Increase in Consumer Spending: ${result.formattedDeltaC}`,
        '',
        `MPC: ${result.formattedMpc}`,
        `MPC Percentage: ${result.formattedMpcPercent}`,
        '',
        `Autonomous Consumption: ${result.formattedAutonomous}`,
        `Disposable Income: ${result.formattedDisposableIncome}`,
        `Consumer Spending: ${result.formattedConsumerSpending}`,
        '',
        `MPS: ${result.formattedMps}`,
        `Theoretical Spending Multiplier: ${result.formattedMultiplier}`,
        `Break-Even Disposable Income: ${result.formattedBreakEven}`,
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
            Marginal propensity to consume and consumption function.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MpcForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />
        <MpcResults
          result={result}
          showIncomeEqualsSpendingLine={input.showIncomeEqualsSpendingLine}
        />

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
