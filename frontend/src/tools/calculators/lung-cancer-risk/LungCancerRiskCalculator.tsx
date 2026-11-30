'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { LungCancerRiskForm } from './LungCancerRiskForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type LungCancerRiskFieldErrors,
  type LungCancerRiskInput,
  type LungCancerRiskResult,
} from './types';
import { validateLungCancerRiskInput } from './validation';

export function LungCancerRiskCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateLungCancerRiskInput(initial);
  const [baseline, setBaseline] = React.useState<LungCancerRiskInput>(() => initial);
  const [input, setInput] = React.useState<LungCancerRiskInput>(() => initial);
  const [errors, setErrors] = React.useState<LungCancerRiskFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<LungCancerRiskResult | null>(
    () => initialValidation.result,
  );
  const [previewBmi, setPreviewBmi] = React.useState<number | null>(
    () => initialValidation.previewBmi,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: LungCancerRiskInput) => {
    const validation = validateLungCancerRiskInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    setPreviewBmi(validation.previewBmi);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    const validation = validateLungCancerRiskInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setPreviewBmi(validation.previewBmi);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    const validation = validateLungCancerRiskInput(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setPreviewBmi(validation.previewBmi);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const handleCopy = async () => {
    if (await copyTextToClipboard(pageUrl)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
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
            HUNT ever-smoker risk (educational).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LungCancerRiskForm
          input={input}
          errors={errors}
          result={result}
          previewBmi={previewBmi}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Lung Cancer Risk Calculator on Omega Calculators"
          copyText={pageUrl}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}