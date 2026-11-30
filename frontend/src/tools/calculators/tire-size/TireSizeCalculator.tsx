'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { TireSizeForm } from './TireSizeForm';
import { TireSizeResults } from './TireSizeResults';
import {
  createBlankInput,
  createEmptyInput,
  type TireSizeFieldErrors,
  type TireSizeInput,
  type TireSizeResult,
} from './types';
import { validateTireSizeInputs } from './validation';

function inputsEqual(a: TireSizeInput, b: TireSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TireSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateTireSizeInputs(initial);
  const [baseline, setBaseline] = React.useState<TireSizeInput>(() => initial);
  const [input, setInput] = React.useState<TireSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<TireSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<TireSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: TireSizeInput) => {
    const validation = validateTireSizeInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateTireSizeInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        'Tire Size Calculator | Omega Calculators',
        '',
        `${result!.primary.tireCode} | Diameter: ${fmt(result!.primary.overallDiameterMm, 1)} mm | Sidewall: ${fmt(result!.primary.sidewallHeightMm, 2)} mm | Circumference: ${fmt(result!.primary.circumferenceMm, 1)} mm`,
        result!.comparison
          ? `vs ${result!.comparison.replacement.tireCode} | ΔD ${fmt(result!.comparison.diameterDifferencePercent, 2)}% | Actual @ ${fmt(result!.comparison.indicatedSpeed, 1)} indicated ≈ ${fmt(result!.comparison.estimatedActualSpeed, 2)} ${result!.comparison.indicatedSpeedUnit}`
          : '',
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Tire Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Dimensions · compare · speedo estimate
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TireSizeForm input={input} errors={errors} onChange={commit} />
        <TireSizeResults result={result} />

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
