'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt, fromPsi } from './calculation';
import { CompressionRatioToPsiForm } from './CompressionRatioToPsiForm';
import { CompressionRatioToPsiResults } from './CompressionRatioToPsiResults';
import {
  MODEL_LABELS,
  createEmptyInput,
  type CompressionRatioToPsiFieldErrors,
  type CompressionRatioToPsiInput,
  type CompressionRatioToPsiResult,
} from './types';
import { validateCompressionRatioToPsiInputs } from './validation';

function inputsEqual(
  a: CompressionRatioToPsiInput,
  b: CompressionRatioToPsiInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CompressionRatioToPsiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateCompressionRatioToPsiInputs(initial);
  const [baseline, setBaseline] = React.useState<CompressionRatioToPsiInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<CompressionRatioToPsiInput>(
    () => initial,
  );
  const [errors, setErrors] =
    React.useState<CompressionRatioToPsiFieldErrors>(
      () => initialValidation.errors,
    );
  const [result, setResult] =
    React.useState<CompressionRatioToPsiResult | null>(
      () => initialValidation.result,
    );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: CompressionRatioToPsiInput) => {
    const validation = validateCompressionRatioToPsiInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateCompressionRatioToPsiInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: CompressionRatioToPsiInput = {
      ...createEmptyInput(),
      numerator: '',
      denominator: '',
      atmosphericPressure: '',
      compressionPressure: '',
      polytropicExponent: '',
    };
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
        'Compression Ratio to PSI Calculator',
        '',
        `Direction: ${result!.direction}`,
        `Model: ${MODEL_LABELS[result!.model]}`,
        `Compression ratio: ${fmt(result!.normalizedCompressionRatio, 2)}:1`,
        `Atmosphere: ${fmt(result!.atmosphericPressurePsi)} psia`,
        `Absolute: ${fmt(fromPsi(result!.absolutePressurePsi, result!.resultPressureUnit))} ${result!.resultPressureUnit}`,
        `Gauge: ${fmt(fromPsi(result!.gaugePressurePsi, result!.resultPressureUnit))} ${result!.resultPressureUnit}`,
        result!.polytropicExponent != null
          ? `n = ${fmt(result!.polytropicExponent, 3)}`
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
            Compression Ratio → PSI
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Theoretical pressure from CR &amp; atmosphere
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CompressionRatioToPsiForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <CompressionRatioToPsiResults result={result} />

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
