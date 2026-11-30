'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import {
  formatMeasurement,
  getEquivalentRingSizes,
} from './calculation';
import { RingSizeForm } from './RingSizeForm';
import { RingSizeResults } from './RingSizeResults';
import {
  createBlankInput,
  createEmptyInput,
  type RingSizeFieldErrors,
  type RingSizeInput,
  type RingSizeResult,
} from './types';
import { validateRingMeasurement } from './validation';

function inputsEqual(a: RingSizeInput, b: RingSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function RingSizeConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateRingMeasurement(initial);
  const [baseline, setBaseline] = React.useState<RingSizeInput>(() => initial);
  const [input, setInput] = React.useState<RingSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<RingSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<RingSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: RingSizeInput) => {
    const validation = validateRingMeasurement(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateRingMeasurement(fresh);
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
  const u = input.measurementUnit;

  const summary = shareable
    ? [
        'Ring Size Converter | Omega Calculators',
        '',
        `Diameter: ${formatMeasurement(result!.insideDiameterMm, u)}`,
        `Circumference: ${formatMeasurement(result!.insideCircumferenceMm, u)}`,
        getEquivalentRingSizes(result!),
        '',
        result!.explanation,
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
            Ring Size Converter
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Diameter · circumference · international chart
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RingSizeForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <RingSizeResults result={result} displayUnit={input.measurementUnit} />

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
