'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { CompressionRatioForm } from './CompressionRatioForm';
import { CompressionRatioResults } from './CompressionRatioResults';
import {
  createEmptyInput,
  type CompressionFieldErrors,
  type CompressionRatioInput,
  type CompressionRatioResult,
} from './types';
import { validateCompressionInputs } from './validation';

function inputsEqual(
  a: CompressionRatioInput,
  b: CompressionRatioInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CompressionRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<CompressionRatioInput>(
    () => initial,
  );
  const [input, setInput] =
    React.useState<CompressionRatioInput>(() => initial);
  const [errors, setErrors] = React.useState<CompressionFieldErrors>({});
  const [result, setResult] = React.useState<CompressionRatioResult | null>(
    null,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: CompressionRatioInput) => {
    const validation = validateCompressionInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        metadata.title,
        '',
        result!.formattedPrimary,
        result!.primaryLabel,
        `Cylinders: ${result!.cylinders}`,
        `Swept / cyl: ${result!.sweptVolumePerCylinderCc.toFixed(2)} cc`,
        `Engine: ${result!.engineDisplacementCc.toFixed(2)} cc`,
        `Vc: ${result!.clearanceVolumeCc.toFixed(2)} cc`,
        `Static CR: ${result!.staticCompressionRatio.toFixed(2)} : 1`,
        result!.dynamicCompressionRatio != null
          ? `Dynamic CR: ${result!.dynamicCompressionRatio.toFixed(2)} : 1`
          : null,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter((line): line is string => line != null)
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
            Compression Ratio
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Static &amp; dynamic engine compression
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CompressionRatioForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <CompressionRatioResults result={result} />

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
