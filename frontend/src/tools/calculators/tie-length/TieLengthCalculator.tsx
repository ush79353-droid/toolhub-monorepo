'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMeasurement, formatRangeMm } from './calculation';
import { TieLengthForm } from './TieLengthForm';
import { TieLengthResults } from './TieLengthResults';
import {
  CATEGORY_LABELS,
  COLLAR_LABELS,
  KNOT_LABELS,
  createBlankInput,
  createEmptyInput,
  type TieLengthFieldErrors,
  type TieLengthInput,
  type TieLengthResult,
} from './types';
import { validateTieLengthInputs } from './validation';

function inputsEqual(a: TieLengthInput, b: TieLengthInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TieLengthCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateTieLengthInputs(initial);
  const [baseline, setBaseline] = React.useState<TieLengthInput>(() => initial);
  const [input, setInput] = React.useState<TieLengthInput>(() => initial);
  const [errors, setErrors] = React.useState<TieLengthFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<TieLengthResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [sectionOpen, setSectionOpen] = React.useState({
    advanced: false,
    chart: false,
  });

  const commit = (next: TieLengthInput) => {
    const validation = validateTieLengthInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateTieLengthInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setSectionOpen({ advanced: false, chart: false });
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
        'Tie Length Calculator | Omega Calculators',
        '',
        `Height: ${formatMeasurement(result!.heightMm, input.unit === 'ft' ? 'cm' : input.unit)}`,
        `Collar: ${COLLAR_LABELS[input.collarSize]}`,
        `Knot: ${KNOT_LABELS[result!.knot]}`,
        `Recommended: ${formatRangeMm(result!.recommendedMinMm, result!.recommendedMaxMm, 'cm')} (${CATEGORY_LABELS[result!.category]})`,
        `≈ ${formatRangeMm(result!.recommendedMinMm, result!.recommendedMaxMm, 'in')}`,
        result!.confidence,
        '',
        ...result!.fitNotes.slice(0, 3),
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
            Tie Length Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Height · collar · knot
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TieLengthForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <TieLengthResults
          result={result}
          displayUnit={input.unit}
          collarLabel={COLLAR_LABELS[input.collarSize]}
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
