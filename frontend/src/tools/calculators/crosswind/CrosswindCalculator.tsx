'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt, fromKnots } from './calculation';
import { CrosswindForm } from './CrosswindForm';
import { CrosswindResults } from './CrosswindResults';
import {
  createEmptyInput,
  type CrosswindFieldErrors,
  type CrosswindInput,
  type CrosswindResult,
} from './types';
import { validateCrosswindInputs } from './validation';

function inputsEqual(a: CrosswindInput, b: CrosswindInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CrosswindCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateCrosswindInputs(initial);
  const [baseline, setBaseline] = React.useState<CrosswindInput>(() => initial);
  const [input, setInput] = React.useState<CrosswindInput>(() => initial);
  const [errors, setErrors] = React.useState<CrosswindFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<CrosswindResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: CrosswindInput) => {
    const validation = validateCrosswindInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateCrosswindInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: CrosswindInput = {
      ...createEmptyInput(),
      windDirection: '',
      windSpeed: '',
      customRunwayHeading: '',
      magneticVariation: '',
    };
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const unit = result?.displayUnit ?? 'kt';

  const summary = shareable
    ? [
        'Crosswind Calculator | Omega Calculators',
        '',
        `Runway: ${result!.runwayNumber}`,
        `Runway heading: ${result!.runwayHeadingDegrees === 0 ? '360°/0°' : `${fmt(result!.runwayHeadingDegrees, 0)}°`}`,
        `Wind direction: ${fmt(result!.windDirectionMagneticDegrees, 1)}° magnetic`,
        `Wind speed: ${fmt(fromKnots(result!.windSpeedKnots, unit))} ${unit}`,
        `Relative angle: ${fmt(result!.relativeWindAngleDegrees, 1)}°`,
        '',
        `Crosswind: ${fmt(fromKnots(result!.crosswindMagnitudeKnots, unit))} ${unit} ${result!.crosswindDirection === 'right' ? 'from the right' : result!.crosswindDirection === 'left' ? 'from the left' : 'none'}`,
        `Headwind: ${fmt(fromKnots(result!.headwindMagnitudeKnots, unit))} ${unit}`,
        `Tailwind: ${fmt(fromKnots(result!.tailwindMagnitudeKnots, unit))} ${unit}`,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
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
            Crosswind Components
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Crosswind, headwind &amp; tailwind for a runway
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CrosswindForm input={input} errors={errors} onChange={commit} />
        <CrosswindResults result={result} />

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
