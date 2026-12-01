'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMeasurement, fmt } from './calculation';
import { QuiltForm } from './QuiltForm';
import { QuiltResults } from './QuiltResults';
import {
  FABRIC_TYPE_LABELS,
  createBlankInput,
  createEmptyInput,
  type QuiltFieldErrors,
  type QuiltInput,
  type QuiltResult,
} from './types';
import { validateQuiltInputs } from './validation';

function inputsEqual(a: QuiltInput, b: QuiltInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function QuiltCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateQuiltInputs(initial);
  const [baseline, setBaseline] = React.useState<QuiltInput>(() => initial);
  const [input, setInput] = React.useState<QuiltInput>(() => initial);
  const [errors, setErrors] = React.useState<QuiltFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<QuiltResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [sectionOpen, setSectionOpen] = React.useState({
    type: true,
    dims: true,
    other: true,
  });

  const commit = (next: QuiltInput) => {
    const validation = validateQuiltInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateQuiltInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setSectionOpen({ type: true, dims: true, other: true });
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
  const u = input.unit;

  const summary = shareable
    ? [
        'Quilt Calculator | Omega Calculators',
        '',
        `Type: ${FABRIC_TYPE_LABELS[result!.fabricType]}`,
        `Quilt: ${formatMeasurement(result!.quiltWidthCm, u)} × ${formatMeasurement(result!.quiltLengthCm, u)}`,
        `Overhang/side: ${formatMeasurement(result!.overhangCm, u)}`,
        `Bolt: ${formatMeasurement(result!.boltWidthCm, u)}`,
        `Layer: ${formatMeasurement(result!.requiredWidthCm, u)} × ${formatMeasurement(result!.requiredLengthCm, u)}`,
        `Panels: ${result!.panelCount} (${result!.selectedLayout})`,
        `Fabric: ${fmt(result!.fabricMeters, 2)} m · ${fmt(result!.fabricYardageYd, 2)} yd`,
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
            Quilt Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Backing · batting · yardage
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <QuiltForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <QuiltResults
          result={result}
          displayUnit={input.unit}
          showAdvanced={input.showAdvanced}
        />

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
