'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { GdpGapForm } from './GdpGapForm';
import { GdpGapResults } from './GdpGapResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type GdpGapFieldErrors,
  type GdpGapInput,
  type GdpGapResult,
} from './types';
import { validateGdpGapInput } from './validation';

function inputsEqual(a: GdpGapInput, b: GdpGapInput): boolean {
  return (
    a.mode === b.mode &&
    a.currency === b.currency &&
    a.actualGdp === b.actualGdp &&
    a.actualMagnitude === b.actualMagnitude &&
    a.potentialGdp === b.potentialGdp &&
    a.potentialMagnitude === b.potentialMagnitude &&
    a.gapPercent === b.gapPercent
  );
}

export function GdpGapCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<GdpGapInput>(() => defaults);
  const [input, setInput] = React.useState<GdpGapInput>(() => defaults);
  const [errors, setErrors] = React.useState<GdpGapFieldErrors>({});
  const [result, setResult] = React.useState<GdpGapResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: GdpGapInput) => {
    const validation = validateGdpGapInput(next);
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
    const empty = createEmptyInput('gap');
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `GDP Gap Calculator | Omega Calculators`,
        '',
        `Actual GDP: ${result!.formattedActual}`,
        `Potential GDP: ${result!.formattedPotential}`,
        '',
        `GDP Gap: ${result!.formattedGap}`,
        `Absolute Output Gap: ${result!.formattedAbsoluteGap}`,
        '',
        `Formula:`,
        `((Actual GDP - Potential GDP) / Potential GDP) × 100`,
        result!.formulaBreakdown,
        '',
        `Interpretation:`,
        result!.interpretation,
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
            Actual vs potential output gap.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GdpGapForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={() => apply(createExampleInput())}
        />
        <GdpGapResults result={result} />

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
