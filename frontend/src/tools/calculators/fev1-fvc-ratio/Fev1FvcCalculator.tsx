'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { Fev1FvcForm } from './Fev1FvcForm';
import {
  createEmptyInput,
  createExampleAmericanPredictionInput,
  createExampleRealInput,
  inputsEqual,
  type Fev1FvcFieldErrors,
  type Fev1FvcInput,
  type Fev1FvcResult,
} from './types';
import { validateFev1FvcInput } from './validation';

export function Fev1FvcRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateFev1FvcInput(initial);
  const [baseline, setBaseline] = React.useState<Fev1FvcInput>(() => initial);
  const [input, setInput] = React.useState<Fev1FvcInput>(() => initial);
  const [errors, setErrors] = React.useState<Fev1FvcFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<Fev1FvcResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: Fev1FvcInput) => {
    const validation = validateFev1FvcInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    const validation = validateFev1FvcInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateFev1FvcInput(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'FEV1/FVC Ratio Calculator',
    '',
    'Educational Tiffeneau / predicted-ratio worksheet.',
    'Not medical advice.',
    '',
    pageUrl,
    '',
    'Omega Calculators',
  ].join('\n');

  const handleCopy = async () => {
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const loadExample = () => {
    if (input.mode === 'real') apply(createExampleRealInput());
    else if (input.study === 'american1999') {
      apply(createExampleAmericanPredictionInput());
    } else {
      apply({
        ...createEmptyInput(),
        mode: 'prediction',
        study: 'european2004',
        sex: 'female',
        ageYears: 40,
        heightCm: 165,
      });
    }
  };

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            FEV1/FVC ratio (educational).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <Fev1FvcForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={loadExample}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="FEV1/FVC Ratio Calculator on Omega Calculators"
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
