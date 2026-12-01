'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMeasurement, fmt } from './calculation';
import { SunglassesForm } from './SunglassesForm';
import { SunglassesResults } from './SunglassesResults';
import {
  FACE_SHAPE_LABELS,
  MODE_LABELS,
  createBlankInput,
  createEmptyInput,
  type SunglassesFieldErrors,
  type SunglassesInput,
  type SunglassesResult,
} from './types';
import { validateSunglassesInputs } from './validation';

function inputsEqual(a: SunglassesInput, b: SunglassesInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function SunglassesSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateSunglassesInputs(initial);
  const [baseline, setBaseline] = React.useState<SunglassesInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<SunglassesInput>(() => initial);
  const [errors, setErrors] = React.useState<SunglassesFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<SunglassesResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [sectionOpen, setSectionOpen] = React.useState({
    measures: true,
    shape: true,
    advanced: false,
    chart: false,
  });

  const commit = (next: SunglassesInput) => {
    const validation = validateSunglassesInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateSunglassesInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
    setSectionOpen({
      measures: true,
      shape: true,
      advanced: false,
      chart: false,
    });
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
        'Sunglasses Size Calculator | Omega Calculators',
        '',
        `Method: ${MODE_LABELS[result!.mode]}`,
        result!.recommendedSize
          ? `Recommended size: ${result!.recommendedSize}`
          : 'Recommended size: unavailable',
        result!.recommendedRangeMm
          ? `Frame width band: ${result!.recommendedRangeMm.min}–${result!.recommendedRangeMm.max} mm`
          : '',
        result!.nominalLensBridgeMm != null
          ? `Nominal 2L+B: ${formatMeasurement(result!.nominalLensBridgeMm, u)}`
          : '',
        result!.actualFrameWidthMm != null
          ? `Overall frame: ${formatMeasurement(result!.actualFrameWidthMm, u)}`
          : '',
        result!.widthDifferenceMm != null
          ? `Frame−face: ${fmt(result!.widthDifferenceMm, 1)} mm`
          : '',
        result!.faceShape
          ? `Face shape: ${FACE_SHAPE_LABELS[result!.faceShape]} · ${result!.frameStyles.join(', ')}`
          : '',
        '',
        result!.fitAssessment,
        'Approximate — brands vary. UV protection is separate from size.',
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
            Sunglasses Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Face · frame · fit
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SunglassesForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
          sectionOpen={sectionOpen}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        <SunglassesResults result={result} displayUnit={input.unit} />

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
