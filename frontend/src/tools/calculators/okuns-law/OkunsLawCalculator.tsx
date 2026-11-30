'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { OkunsLawForm } from './OkunsLawForm';
import { OkunsLawResults } from './OkunsLawResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type OkunsLawFieldErrors,
  type OkunsLawInput,
  type OkunsLawResult,
} from './types';
import { validateOkunsLawInput } from './validation';

function inputsEqual(a: OkunsLawInput, b: OkunsLawInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function OkunsLawCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<OkunsLawInput>(() => defaults);
  const [input, setInput] = React.useState<OkunsLawInput>(() => defaults);
  const [errors, setErrors] = React.useState<OkunsLawFieldErrors>({});
  const [result, setResult] = React.useState<OkunsLawResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: OkunsLawInput) => {
    const validation = validateOkunsLawInput(next);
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
    setInput(createEmptyInput(input.mode));
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        "Okun's Law Calculator | Omega Calculators",
        '',
        `Calculation Mode: ${result.modeLabel}`,
        '',
        result.formattedUnemploymentRate !== '—'
          ? `Unemployment Rate: ${result.formattedUnemploymentRate}`
          : null,
        result.formattedNaturalRate !== '—'
          ? `Natural Unemployment Rate: ${result.formattedNaturalRate}`
          : null,
        result.formattedOutputGapCoeff !== '—'
          ? `Okun Coefficient (β): ${result.formattedOutputGapCoeff}`
          : null,
        result.formattedUnemploymentGap !== '—'
          ? `Unemployment Gap: ${result.formattedUnemploymentGap}`
          : null,
        result.formattedOutputGap !== '—'
          ? `Estimated Output Gap: ${result.formattedOutputGap}`
          : null,
        result.formattedActualGrowth !== '—'
          ? `Actual GDP Growth: ${result.formattedActualGrowth}`
          : null,
        result.formattedTrendGrowth !== '—'
          ? `Trend GDP Growth: ${result.formattedTrendGrowth}`
          : null,
        result.formattedGrowthCoeff !== '—'
          ? `Okun Coefficient (α): ${result.formattedGrowthCoeff}`
          : null,
        result.formattedGrowthGap !== '—'
          ? `GDP Growth Gap: ${result.formattedGrowthGap}`
          : null,
        result.formattedUnemploymentChange !== '—'
          ? `Change in Unemployment: ${result.formattedUnemploymentChange}`
          : null,
        result.formattedRequiredGrowth !== '—'
          ? `Required GDP Growth: ${result.formattedRequiredGrowth}`
          : null,
        '',
        'Interpretation:',
        result.interpretation,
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
            Unemployment, output gaps, and GDP growth (Okun).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <OkunsLawForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput(input.mode))}
        />
        <OkunsLawResults result={result} />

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
