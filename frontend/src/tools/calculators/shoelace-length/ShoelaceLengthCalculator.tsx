'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMeasurement, fmt } from './calculation';
import { ShoelaceForm } from './ShoelaceForm';
import { ShoelaceResults } from './ShoelaceResults';
import {
  LACING_PATTERN_LABELS,
  createBlankInput,
  createEmptyInput,
  type ShoelaceFieldErrors,
  type ShoelaceInput,
  type ShoelaceResult,
} from './types';
import { validateShoelaceInputs } from './validation';

function inputsEqual(a: ShoelaceInput, b: ShoelaceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ShoelaceLengthCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateShoelaceInputs(initial);
  const [baseline, setBaseline] = React.useState<ShoelaceInput>(() => initial);
  const [input, setInput] = React.useState<ShoelaceInput>(() => initial);
  const [errors, setErrors] = React.useState<ShoelaceFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<ShoelaceResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [sectionOpen, setSectionOpen] = React.useState({
    setup: true,
    spacing: true,
    advanced: false,
  });

  const commit = (next: ShoelaceInput) => {
    const validation = validateShoelaceInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateShoelaceInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setSectionOpen({ setup: true, spacing: true, advanced: false });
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
        'Shoelace Length Calculator | Omega Calculators',
        '',
        `Pattern: ${LACING_PATTERN_LABELS[result!.pattern]}`,
        `Eyelet pairs: ${result!.eyeletPairs}`,
        `Horizontal: ${formatMeasurement(result!.horizontalMm, u)}`,
        `Vertical: ${formatMeasurement(result!.verticalMm, u)}`,
        `Free ends (combined): ${formatMeasurement(result!.freeEndMm, u)}`,
        `Lacing path: ${formatMeasurement(result!.lacingPathMm, u)}`,
        `Estimated total: ${formatMeasurement(result!.totalLengthMm, u)}`,
        result!.recommendedStandardCm != null
          ? `Recommended standard: ${result!.recommendedStandardCm} cm`
          : 'Recommended standard: custom (above 240 cm)',
        '',
        result!.explanation,
        '',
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
            Shoelace Length Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Pattern · eyelets · spacing
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ShoelaceForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <ShoelaceResults result={result} displayUnit={input.unit} />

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
        {result ? (
          <p className="sr-only">
            Estimated lace length {fmt(result.totalLengthMm / 10, 2)} centimeters.
          </p>
        ) : null}
      </div>
    </section>
  );
}
