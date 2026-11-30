'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMeasurement, fmt } from './calculation';
import { CurtainSizeForm } from './CurtainSizeForm';
import { CurtainSizeResults } from './CurtainSizeResults';
import {
  CURTAIN_TYPE_LABELS,
  createBlankInput,
  createEmptyInput,
  type CurtainSizeFieldErrors,
  type CurtainSizeInput,
  type CurtainSizeResult,
} from './types';
import { validateCurtainSizeInputs } from './validation';

function inputsEqual(a: CurtainSizeInput, b: CurtainSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CurtainSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateCurtainSizeInputs(initial);
  const [baseline, setBaseline] = React.useState<CurtainSizeInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<CurtainSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<CurtainSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<CurtainSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: CurtainSizeInput) => {
    const validation = validateCurtainSizeInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateCurtainSizeInputs(fresh);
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
        'Curtain Size Calculator | Omega Calculators',
        '',
        `Type: ${CURTAIN_TYPE_LABELS[result!.curtainType]}`,
        `Length: ${formatMeasurement(result!.recommendedCurtainLengthCm, input.unit)}`,
        `Total width: ${formatMeasurement(result!.totalCurtainWidthCm, input.unit)}`,
        `Per panel: ${formatMeasurement(result!.curtainWidthPerPanelCm, input.unit)}`,
        `Panels: ${result!.numberOfPanels} · Fullness: ${fmt(result!.fullnessMultiplier, 2)}×`,
        `Rod: ${formatMeasurement(result!.effectiveRodWidthCm, input.unit)}`,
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
            Curtain Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Length · width · panels
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CurtainSizeForm input={input} errors={errors} onChange={commit} />
        <CurtainSizeResults result={result} displayUnit={input.unit} />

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
