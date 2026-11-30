'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { FibonacciForm } from './FibonacciForm';
import { FibonacciResults } from './FibonacciResults';
import {
  createDefaultInput,
  createEmptyInput,
  type FibonacciFieldErrors,
  type FibonacciInput,
  type FibonacciResult,
} from './types';
import { validateFibonacciInput } from './validation';

function inputsEqual(a: FibonacciInput, b: FibonacciInput): boolean {
  return (
    a.lowPrice === b.lowPrice &&
    a.highPrice === b.highPrice &&
    a.trend === b.trend &&
    a.levelType === b.levelType
  );
}

export function FibonacciRetracementCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FibonacciInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<FibonacciInput>(() => defaults);
  const [errors, setErrors] = React.useState<FibonacciFieldErrors>({});
  const [result, setResult] = React.useState<FibonacciResult | null>(() =>
    validateFibonacciInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: FibonacciInput) => {
    const validation = validateFibonacciInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateFibonacciInput(fresh);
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
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Trend: ${input.trend}`,
        `Type: ${input.levelType}`,
        `Low price: ${input.lowPrice}`,
        `High price: ${input.highPrice}`,
        `Price difference: ${result!.formattedDifference}`,
        ...result!.levels.map(
          (l) => `${l.percentageLabel}: ${l.formattedPrice}`
        ),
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
            Fibonacci retracement and extension price levels.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FibonacciForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <FibonacciResults input={input} result={result} />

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
