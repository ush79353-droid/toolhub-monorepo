'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMeasurement } from './calculation';
import { PleatedSkirtForm } from './PleatedSkirtForm';
import { PleatedSkirtResults } from './PleatedSkirtResults';
import {
  PLEAT_TYPE_LABELS,
  createBlankInput,
  createEmptyInput,
  type PleatedSkirtFieldErrors,
  type PleatedSkirtInput,
  type PleatedSkirtResult,
} from './types';
import { validatePleatedSkirtInputs } from './validation';

function inputsEqual(a: PleatedSkirtInput, b: PleatedSkirtInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PleatedSkirtCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validatePleatedSkirtInputs(initial);
  const [baseline, setBaseline] = React.useState<PleatedSkirtInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<PleatedSkirtInput>(() => initial);
  const [errors, setErrors] = React.useState<PleatedSkirtFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<PleatedSkirtResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [sectionOpen, setSectionOpen] = React.useState({
    measures: true,
    skirt: true,
    waistband: true,
  });

  const commit = (next: PleatedSkirtInput) => {
    const validation = validatePleatedSkirtInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validatePleatedSkirtInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setSectionOpen({ measures: true, skirt: true, waistband: true });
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
        'Pleated Skirt Calculator | Omega Calculators',
        '',
        `Waist: ${input.waist} ${u}`,
        `Skirt length: ${input.skirtLength} ${u}`,
        `Pleat type: ${PLEAT_TYPE_LABELS[result!.pleatType]}`,
        `Pleats: ${result!.numberOfPleats} × ${formatMeasurement(result!.adjustedPleatWidthCm, u)}`,
        `Skirt fabric: ${formatMeasurement(result!.skirtFabricWidthCm, u)} × ${formatMeasurement(result!.skirtFabricLengthCm, u)}`,
        `Waistband: ${formatMeasurement(result!.waistbandFabricLengthCm, u)} × ${formatMeasurement(result!.waistbandFabricWidthCm, u)}`,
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
            Pleated Skirt Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Knife · box · fabric cutting
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PleatedSkirtForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <PleatedSkirtResults
          result={result}
          displayUnit={input.unit}
          showAdvanced={input.showAdvanced}
          onToggleAdvanced={() =>
            commit({ ...input, showAdvanced: !input.showAdvanced })
          }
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
