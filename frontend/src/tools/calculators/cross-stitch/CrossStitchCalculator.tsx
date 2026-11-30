'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMeasurement, fmt } from './calculation';
import { CrossStitchForm } from './CrossStitchForm';
import { CrossStitchResults } from './CrossStitchResults';
import {
  createBlankInput,
  createEmptyInput,
  type CrossStitchFieldErrors,
  type CrossStitchInput,
  type CrossStitchResult,
} from './types';
import { validateCrossStitchInputs } from './validation';

function inputsEqual(a: CrossStitchInput, b: CrossStitchInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CrossStitchCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateCrossStitchInputs(initial);
  const [baseline, setBaseline] = React.useState<CrossStitchInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<CrossStitchInput>(() => initial);
  const [errors, setErrors] = React.useState<CrossStitchFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<CrossStitchResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: CrossStitchInput) => {
    const validation = validateCrossStitchInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateCrossStitchInputs(fresh);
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
        'Cross-Stitch Calculator | Omega Calculators',
        '',
        `Finished: ${formatMeasurement(result!.finishedWidthCm, input.unit)} × ${formatMeasurement(result!.finishedHeightCm, input.unit)}`,
        `Fabric: ${formatMeasurement(result!.fabricWidthCm, input.unit)} × ${formatMeasurement(result!.fabricHeightCm, input.unit)}`,
        `D = ${fmt(result!.effectiveStitchesPerInch, 3)} spi · Positions = ${result!.totalPatternPositions.toLocaleString('en-US')}`,
        '',
        ...result!.formulaSteps,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ].join('\n')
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
            Cross-Stitch Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Pattern · fabric · floss
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CrossStitchForm input={input} errors={errors} onChange={commit} />
        <CrossStitchResults result={result} displayUnit={input.unit} />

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
