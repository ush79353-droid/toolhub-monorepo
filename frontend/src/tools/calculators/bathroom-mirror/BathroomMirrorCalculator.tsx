'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { MIRROR_TYPE_LABELS } from './types';
import { formatMeasurement } from './calculation';
import { BathroomMirrorForm } from './BathroomMirrorForm';
import { BathroomMirrorResults } from './BathroomMirrorResults';
import {
  createBlankInput,
  createEmptyInput,
  type BathroomMirrorFieldErrors,
  type BathroomMirrorInput,
  type BathroomMirrorResult,
} from './types';
import { validateBathroomMirrorInputs } from './validation';

function inputsEqual(a: BathroomMirrorInput, b: BathroomMirrorInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BathroomMirrorCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateBathroomMirrorInputs(initial);
  const [baseline, setBaseline] = React.useState<BathroomMirrorInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<BathroomMirrorInput>(() => initial);
  const [errors, setErrors] = React.useState<BathroomMirrorFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<BathroomMirrorResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: BathroomMirrorInput) => {
    const validation = validateBathroomMirrorInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateBathroomMirrorInputs(fresh);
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
  const u = result?.unit ?? input.unit;

  const summary = shareable
    ? [
        'Bathroom Mirror Size Calculator | Omega Calculators',
        '',
        `Type: ${MIRROR_TYPE_LABELS[result!.mirrorType]}`,
        `Vanity: ${formatMeasurement(result!.vanityWidthMm, u)} W × ${formatMeasurement(result!.vanityHeightMm, u)} H`,
        `Ceiling: ${formatMeasurement(result!.ceilingHeightMm, u)}`,
        `Recommended: ${result!.sizeLabel}`,
        `Bottom: ${formatMeasurement(result!.bottomHeightMm, u)} · Top: ${formatMeasurement(result!.topHeightMm, u)}`,
        `Gap above vanity: ${formatMeasurement(result!.vanityGapMm, u)}`,
        `Ceiling clearance: ${formatMeasurement(result!.actualCeilingClearanceMm, u)}`,
        '',
        'Design guideline only — not a building code requirement.',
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
            Bathroom Mirror Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Vanity · mounting · clearance
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BathroomMirrorForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <BathroomMirrorResults result={result} />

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
