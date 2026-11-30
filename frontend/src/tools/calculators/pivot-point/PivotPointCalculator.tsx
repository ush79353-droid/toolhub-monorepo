'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatPivotPrice } from './calculation';
import { PivotPointForm } from './PivotPointForm';
import { PivotPointResults } from './PivotPointResults';
import {
  createDefaultInput,
  createEmptyInput,
  PIVOT_METHOD_LABELS,
  type PivotPointFieldErrors,
  type PivotPointInput,
  type PivotPointResult,
} from './types';
import { validatePivotPointInput } from './validation';

function inputsEqual(a: PivotPointInput, b: PivotPointInput): boolean {
  return (
    a.method === b.method &&
    a.high === b.high &&
    a.low === b.low &&
    a.close === b.close &&
    a.open === b.open &&
    a.currency === b.currency
  );
}

export function PivotPointCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PivotPointInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PivotPointInput>(() => defaults);
  const [errors, setErrors] = React.useState<PivotPointFieldErrors>({});
  const [result, setResult] = React.useState<PivotPointResult | null>(() =>
    validatePivotPointInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PivotPointInput) => {
    const validation = validatePivotPointInput(next);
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
    const validation = validatePivotPointInput(fresh);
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
  const shareable = result != null && result.pivot != null;

  const money = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isFinite(n)
      ? `${symbol}${formatPivotPrice(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const levelLine = (label: string, formatted: string | null) =>
    formatted ? `${label}: ${formatted}` : null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Method: ${PIVOT_METHOD_LABELS[result!.method]}`,
        '',
        `High Price: ${money(input.high)}`,
        `Low Price: ${money(input.low)}`,
        `Close Price: ${money(input.close)}`,
        result!.method === 'demark'
          ? `Open Price: ${money(input.open)}`
          : null,
        '',
        levelLine('Resistance 4', result!.formattedR4),
        levelLine('Resistance 3', result!.formattedR3),
        levelLine('Resistance 2', result!.formattedR2),
        levelLine('Resistance 1', result!.formattedR1),
        `Pivot Point: ${result!.formattedPivot}`,
        levelLine('Support 1', result!.formattedS1),
        levelLine('Support 2', result!.formattedS2),
        levelLine('Support 3', result!.formattedS3),
        levelLine('Support 4', result!.formattedS4),
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
      ]
        .filter((line): line is string => line != null)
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
            Classic, Woodie, Camarilla, Fibonacci, and DeMark pivot levels.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PivotPointForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <PivotPointResults result={result} />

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
