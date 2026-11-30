'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { MoneyCounterForm } from './MoneyCounterForm';
import { MoneyCounterResults } from './MoneyCounterResults';
import {
  createDefaultInput,
  createEmptyInput,
  type MoneyCounterFieldErrors,
  type MoneyCounterInput,
  type MoneyCounterResult,
} from './types';
import { validateMoneyCounterInput } from './validation';

function inputsEqual(a: MoneyCounterInput, b: MoneyCounterInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function MoneyCounterCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MoneyCounterInput>(
    () => initial
  );
  const [input, setInput] = React.useState<MoneyCounterInput>(() => initial);
  const [errors, setErrors] = React.useState<MoneyCounterFieldErrors>({});
  const [result, setResult] = React.useState<MoneyCounterResult | null>(() =>
    validateMoneyCounterInput(initial).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: MoneyCounterInput) => {
    const validation = validateMoneyCounterInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateMoneyCounterInput(fresh);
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
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Currency: ${result!.currency}`,
        `Include coins: ${result!.includeCoins ? 'yes' : 'no'}`,
        `Total money: ${result!.formattedTotal}`,
        `Pieces: ${result!.pieceCount}`,
        '',
        result!.explanation,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ].join('\n')
    : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Count banknotes and coins by denomination.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MoneyCounterForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <MoneyCounterResults result={result} />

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
