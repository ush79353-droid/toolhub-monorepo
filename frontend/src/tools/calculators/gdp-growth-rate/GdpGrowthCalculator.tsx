'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { GdpGrowthForm } from './GdpGrowthForm';
import { GdpGrowthResults } from './GdpGrowthResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type GdpGrowthFieldErrors,
  type GdpGrowthInput,
  type GdpGrowthResult,
} from './types';
import { validateGdpGrowthInput } from './validation';

function inputsEqual(a: GdpGrowthInput, b: GdpGrowthInput): boolean {
  return (
    a.mode === b.mode &&
    a.currency === b.currency &&
    a.currentGdp === b.currentGdp &&
    a.currentMagnitude === b.currentMagnitude &&
    a.previousGdp === b.previousGdp &&
    a.previousMagnitude === b.previousMagnitude &&
    a.growthPercent === b.growthPercent &&
    a.period === b.period &&
    a.measureType === b.measureType &&
    a.annualizeQuarterly === b.annualizeQuarterly
  );
}

export function GdpGrowthRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<GdpGrowthInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<GdpGrowthInput>(() => defaults);
  const [errors, setErrors] = React.useState<GdpGrowthFieldErrors>({});
  const [result, setResult] = React.useState<GdpGrowthResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GdpGrowthInput) => {
    const validation = validateGdpGrowthInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    apply({ ...input, currency });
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
    const empty = createEmptyInput('growth');
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `GDP Growth Rate Calculator | Omega Calculators`,
        '',
        `Previous GDP: ${result!.formattedPrevious}`,
        `Current GDP: ${result!.formattedCurrent}`,
        '',
        `GDP Change: ${result!.formattedAbsoluteChange}`,
        `GDP Growth: ${result!.formattedGrowth}`,
        result!.formattedAnnualized
          ? `Annualized QoQ (optional): ${result!.formattedAnnualized}`
          : '',
        `Period: ${result!.periodLabel}`,
        `Measurement: ${result!.measureLabel}`,
        '',
        `Formula:`,
        `((Current GDP - Previous GDP) / Previous GDP) × 100`,
        result!.formulaBreakdown,
        '',
        `Interpretation:`,
        result!.interpretation,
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
            Percentage change in GDP between two periods.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GdpGrowthForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={() => apply(createExampleInput())}
        />
        <GdpGrowthResults result={result} />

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
