'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { emptyResult } from './calculation';
import { StrokeVolumeForm } from './StrokeVolumeForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type StrokeVolumeFieldErrors,
  type StrokeVolumeInput,
  type StrokeVolumeResult,
} from './types';
import { validateStrokeVolumeInput } from './validation';

export function StrokeVolumeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<StrokeVolumeInput>(
    () => initial
  );
  const [input, setInput] = React.useState<StrokeVolumeInput>(() => initial);
  const [errors, setErrors] = React.useState<StrokeVolumeFieldErrors>({});
  const [result, setResult] = React.useState<StrokeVolumeResult>(() =>
    emptyResult()
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: StrokeVolumeInput) => {
    const validation = validateStrokeVolumeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(emptyResult());
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(emptyResult());
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'Stroke Volume Calculator',
    '',
    'Educational stroke volume from cardiac output and heart rate.',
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
            Stroke volume, Mosteller BSA, and indexed hemodynamics.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <StrokeVolumeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Stroke Volume Calculator on Omega Calculators"
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result.strokeVolumeMl && !result.bsaM2}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
