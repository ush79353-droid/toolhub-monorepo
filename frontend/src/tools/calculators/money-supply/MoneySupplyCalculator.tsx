'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MoneySupplyForm } from './MoneySupplyForm';
import { MoneySupplyResults } from './MoneySupplyResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type MoneySupplyFieldErrors,
  type MoneySupplyInput,
  type MoneySupplyResult,
} from './types';
import { validateMoneySupplyInput } from './validation';

function inputsEqual(a: MoneySupplyInput, b: MoneySupplyInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function MoneySupplyCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MoneySupplyInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MoneySupplyInput>(() => defaults);
  const [errors, setErrors] = React.useState<MoneySupplyFieldErrors>({});
  const [result, setResult] = React.useState<MoneySupplyResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: MoneySupplyInput) => {
    const validation = validateMoneySupplyInput(next);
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
    empty.definition = input.definition;
    empty.magnitude = input.magnitude;
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        'Money Supply Calculator | Omega Calculators',
        '',
        `Definition: ${result.definitionLabel}`,
        '',
        `M0: ${result.formattedM0}`,
        `Monetary Base: ${result.formattedMb}`,
        `M1: ${result.formattedM1}`,
        `M2: ${result.formattedM2}`,
        `MZM: ${result.formattedMzm}`,
        `M3: ${result.formattedM3}`,
        `M4: ${result.formattedM4}`,
        '',
        'Note: Results depend on the selected monetary aggregate definitions.',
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
            M0, monetary base, M1, M2, and optional broader aggregates.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MoneySupplyForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />
        <MoneySupplyResults result={result} />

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
