'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { GiniForm } from './GiniForm';
import { GiniResults } from './GiniResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  createIncomeExampleInput,
  type GiniFieldErrors,
  type GiniInput,
  type GiniResult,
} from './types';
import { validateGiniInput } from './validation';

function inputsEqual(a: GiniInput, b: GiniInput): boolean {
  return (
    a.mode === b.mode &&
    a.areaA === b.areaA &&
    a.areaB === b.areaB &&
    a.incomesText === b.incomesText
  );
}

export function GiniCoefficientCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<GiniInput>(() => defaults);
  const [input, setInput] = React.useState<GiniInput>(() => defaults);
  const [errors, setErrors] = React.useState<GiniFieldErrors>({});
  const [result, setResult] = React.useState<GiniResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GiniInput) => {
    const validation = validateGiniInput(next);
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
    const empty = createEmptyInput(input.mode);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `Gini Coefficient Calculator | Omega Calculators`,
        '',
        result!.areaA != null
          ? `Area A: ${result!.areaA} unit²`
          : `Observations: ${result!.observationCount}`,
        result!.areaB != null ? `Area B: ${result!.areaB} unit²` : '',
        '',
        `Gini Coefficient: ${result!.formattedGini}`,
        `Gini Index: ${result!.formattedIndex}`,
        '',
        `Formula:`,
        result!.formulaBreakdown,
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
            Inequality from Lorenz areas or incomes.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GiniForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
          onLoadIncomeExample={() => apply(createIncomeExampleInput())}
        />
        <GiniResults result={result} />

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
