'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { RelativeStrengthIndexForm } from './RelativeStrengthIndexForm';
import { RelativeStrengthIndexResults } from './RelativeStrengthIndexResults';
import {
  createDefaultInput,
  createEmptyInput,
  type RelativeStrengthIndexFieldErrors,
  type RelativeStrengthIndexInput,
  type RelativeStrengthIndexResult,
} from './types';
import { validateRelativeStrengthIndexInput } from './validation';

function inputsEqual(
  a: RelativeStrengthIndexInput,
  b: RelativeStrengthIndexInput
): boolean {
  if (
    a.period !== b.period ||
    a.method !== b.method ||
    a.prices.length !== b.prices.length
  ) {
    return false;
  }
  return a.prices.every(
    (p, i) => p.id === b.prices[i]!.id && p.price === b.prices[i]!.price
  );
}

export function RelativeStrengthIndexCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] =
    React.useState<RelativeStrengthIndexInput>(() => defaults);
  const [input, setInput] = React.useState<RelativeStrengthIndexInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<RelativeStrengthIndexFieldErrors>({});
  const [result, setResult] =
    React.useState<RelativeStrengthIndexResult | null>(() =>
      validateRelativeStrengthIndexInput(defaults).result
    );
  const [shared, setShared] = React.useState(false);

  const apply = (next: RelativeStrengthIndexInput) => {
    const validation = validateRelativeStrengthIndexInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateRelativeStrengthIndexInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null && result.status === 'valid';

  const methodLabel =
    input.method === 'wilder' ? "Wilder's RSI" : 'Simple-average RSI';

  const pricesLine = input.prices
    .map((p) => p.price.trim())
    .filter(Boolean)
    .join(', ');

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `RSI Period: ${input.period}`,
        `Calculation Method: ${methodLabel}`,
        '',
        `Closing Prices:`,
        pricesLine,
        '',
        `Average Gain: ${result!.formattedAvgGain ?? '; '}`,
        `Average Loss: ${result!.formattedAvgLoss ?? '; '}`,
        `Relative Strength: ${result!.formattedRs ?? '; '}`,
        '',
        `RSI: ${result!.formattedRsi ?? '; '}`,
        result!.interpretation
          ? `Interpretation: ${result!.interpretation}`
          : null,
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
            Relative Strength Index (RSI) from sequential closing prices.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RelativeStrengthIndexForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <RelativeStrengthIndexResults result={result} />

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
