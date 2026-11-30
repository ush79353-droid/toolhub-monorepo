'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { PppForm } from './PppForm';
import { PppResults } from './PppResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type PppFieldErrors,
  type PppInput,
  type PppResult,
} from './types';
import { validatePppInput } from './validation';

function inputsEqual(a: PppInput, b: PppInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PppCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PppInput>(() => defaults);
  const [input, setInput] = React.useState<PppInput>(() => defaults);
  const [errors, setErrors] = React.useState<PppFieldErrors>({});
  const [result, setResult] = React.useState<PppResult | null>(() =>
    validatePppInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PppInput) => {
    const validation = validatePppInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validatePppInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput(input.mode));
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        'PPP Calculator: Purchasing Power Parity | Omega Calculators',
        '',
        `Mode: ${result.mode}`,
        result.year != null ? `Reference year: ${result.year}` : null,
        `Source: ${result.sourceName} (${result.sourceCurrency})`,
        `Target: ${result.targetName} (${result.targetCurrency})`,
        `Salary (${result.period}): ${result.formattedSalary}`,
        `Intl $: ${result.formattedIntl}`,
        `PPP-adjusted: ${result.formattedPppSalary}`,
        `PPP rate: ${result.formattedPppRate}`,
        `Market: ${result.formattedMarketSalary}`,
        `Relative price level: ${result.formattedRelative}`,
        '',
        result.interpretation,
        '',
        result.dataAttribution,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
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
          <p className="text-xs font-normal text-muted-foreground">
            PPP salary equivalence and market FX comparison.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PppForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput(input.mode))}
        />
        <PppResults result={result} />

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
