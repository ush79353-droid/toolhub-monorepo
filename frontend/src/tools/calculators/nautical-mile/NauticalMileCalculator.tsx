'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt, fromMeters } from './calculation';
import { NauticalMileForm } from './NauticalMileForm';
import { NauticalMileResults } from './NauticalMileResults';
import {
  createEmptyInput,
  type NauticalMileFieldErrors,
  type NauticalMileInput,
  type NauticalMileResult,
} from './types';
import { validateNauticalMileInputs } from './validation';

function inputsEqual(a: NauticalMileInput, b: NauticalMileInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function NauticalMileCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateNauticalMileInputs(initial);
  const [baseline, setBaseline] = React.useState<NauticalMileInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<NauticalMileInput>(() => initial);
  const [errors, setErrors] = React.useState<NauticalMileFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<NauticalMileResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: NauticalMileInput) => {
    const validation = validateNauticalMileInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateNauticalMileInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: NauticalMileInput = {
      ...createEmptyInput(),
      nmiValue: '',
      imperialValue: '',
      metricValue: '',
      distance: '',
      speed: '',
      time: '',
      convertSpeedValue: '',
      lat1: '',
      lon1: '',
      lat2: '',
      lon2: '',
      showSpeedConvert: false,
      showCoords: false,
    };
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
        'Nautical Mile Calculator | Omega Calculators',
        '',
        result!.nmiDisplay && result!.metricDisplay && result!.imperialDisplay
          ? `${result!.nmiDisplay} = ${result!.metricDisplay} = ${result!.imperialDisplay}`
          : '',
        result!.distanceDisplay
          ? `Travel: ${result!.distanceDisplay} at ${result!.speedDisplay} in ${result!.timeDisplay}`
          : '',
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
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
            Nautical Mile Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Convert nmi · knots · travel time
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NauticalMileForm
          input={input}
          errors={errors}
          onChange={commit}
          computedNmi={
            result?.nauticalMiles != null
              ? fmt(result.nauticalMiles)
              : undefined
          }
          computedImperial={
            result?.meters != null
              ? fmt(fromMeters(result.meters, input.imperialUnit))
              : undefined
          }
          computedMetric={
            result?.meters != null
              ? fmt(fromMeters(result.meters, input.metricUnit))
              : undefined
          }
          computedDistance={
            result?.distanceValue != null
              ? fmt(result.distanceValue)
              : undefined
          }
          computedSpeed={
            result?.speedValue != null ? fmt(result.speedValue) : undefined
          }
          computedTime={
            result?.timeValue != null ? fmt(result.timeValue) : undefined
          }
        />
        <NauticalMileResults result={result} />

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
