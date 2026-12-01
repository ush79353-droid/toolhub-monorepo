'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { LcrForm } from './LcrForm';
import { LcrResults } from './LcrResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  createHqlaHelperExampleInput,
  type LcrFieldErrors,
  type LcrInput,
  type LcrResult,
} from './types';
import { validateLcrInput } from './validation';

function inputsEqual(a: LcrInput, b: LcrInput): boolean {
  return (
    a.highQualityLiquidAssets === b.highQualityLiquidAssets &&
    a.netCashOutflows30Days === b.netCashOutflows30Days &&
    a.level1Assets === b.level1Assets &&
    a.level2AAssets === b.level2AAssets &&
    a.level2B25Assets === b.level2B25Assets &&
    a.level2B50Assets === b.level2B50Assets &&
    a.totalCashOutflows === b.totalCashOutflows &&
    a.totalCashInflows === b.totalCashInflows
  );
}

export function LcrCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<LcrInput>(() => defaults);
  const [input, setInput] = React.useState<LcrInput>(() => defaults);
  const [errors, setErrors] = React.useState<LcrFieldErrors>({});
  const [result, setResult] = React.useState<LcrResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: LcrInput) => {
    const validation = validateLcrInput(next);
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
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        'LCR Calculator | Omega Calculators',
        '',
        `High-Quality Liquid Assets: ${result.formattedHqla}`,
        `Expected 30-Day Net Cash Outflows: ${result.formattedOutflows}`,
        '',
        `Liquidity Coverage Ratio: ${result.formattedLcr}`,
        `Coverage Multiple: ${result.formattedMultiple}`,
        `Liquidity Surplus/Shortfall: ${result.formattedDifference}`,
        '',
        'Formula:',
        'LCR = (HQLA / Expected 30-Day Net Cash Outflows) × 100',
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
            Liquidity coverage ratio (educational estimate).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LcrForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
          onLoadHqlaExample={() => apply(createHqlaHelperExampleInput())}
        />
        <LcrResults result={result} />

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
