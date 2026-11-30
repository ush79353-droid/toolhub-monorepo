'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { EngineHoursForm } from './EngineHoursForm';
import { EngineHoursResults } from './EngineHoursResults';
import {
  MODE_LABELS,
  createEmptyInput,
  type EngineHoursFieldErrors,
  type EngineHoursInput,
  type EngineHoursResult,
} from './types';
import { validateEngineHoursInputs } from './validation';

function inputsEqual(a: EngineHoursInput, b: EngineHoursInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function EngineHoursToMilesConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateEngineHoursInputs(initial);
  const [baseline, setBaseline] = React.useState<EngineHoursInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<EngineHoursInput>(() => initial);
  const [errors, setErrors] = React.useState<EngineHoursFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<EngineHoursResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: EngineHoursInput) => {
    const validation = validateEngineHoursInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateEngineHoursInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: EngineHoursInput = {
      ...createEmptyInput(),
      engineHours: '',
      averageSpeed: '',
      distance: '',
      maintenanceFactor: '',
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
        'Engine Hours to Miles Converter | Omega Calculators',
        '',
        `Mode: ${MODE_LABELS[result!.mode]}`,
        result!.engineHoursValue != null
          ? `Engine hours: ${result!.engineHoursValue} h`
          : null,
        result!.averageSpeedMph != null
          ? `Average speed: ${result!.averageSpeedMph} mph`
          : null,
        result!.mode === 'stationary'
          ? `Actual distance: 0 mi`
          : null,
        result!.maintenanceEquivalentMiles != null
          ? `Maintenance-equivalent: ${result!.maintenanceEquivalentMiles} mi`
          : null,
        result!.distanceMiles != null && result!.mode !== 'stationary'
          ? `Estimated distance: ${result!.distanceMiles} mi`
          : null,
        result!.estimatedDrivingHours != null
          ? `Estimated driving hours: ${result!.estimatedDrivingHours} h`
          : null,
        '',
        result!.displayPrimary,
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
            Engine Hours ↔ Miles
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Distance, reverse hours &amp; idle equivalents
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EngineHoursForm input={input} errors={errors} onChange={commit} />
        <EngineHoursResults result={result} />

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
