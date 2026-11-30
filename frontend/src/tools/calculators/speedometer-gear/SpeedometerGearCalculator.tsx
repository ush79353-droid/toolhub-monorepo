'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { SpeedometerGearForm } from './SpeedometerGearForm';
import { SpeedometerGearResults } from './SpeedometerGearResults';
import {
  createBlankInput,
  createEmptyInput,
  type SpeedometerGearFieldErrors,
  type SpeedometerGearInput,
  type SpeedometerGearResult,
} from './types';
import { validateSpeedometerGearInputs } from './validation';

function inputsEqual(
  a: SpeedometerGearInput,
  b: SpeedometerGearInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function SpeedometerGearCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateSpeedometerGearInputs(initial);
  const [baseline, setBaseline] = React.useState<SpeedometerGearInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<SpeedometerGearInput>(
    () => initial,
  );
  const [errors, setErrors] = React.useState<SpeedometerGearFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<SpeedometerGearResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: SpeedometerGearInput) => {
    const validation = validateSpeedometerGearInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateSpeedometerGearInputs(fresh);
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
        'Speedometer Gear Calculator | Omega Calculators',
        '',
        `Tire Diameter: ${input.tireDiameter || '—'} ${input.tireDiameterUnit} | Axle Ratio: ${input.axleRatio} | Driving Gear: ${input.drivingGearTeeth} teeth | Recommended Driven Gear: ${result!.recommendedTeethDisplay}`,
        `Revolutions: ${result!.tireRevolutionsPerMileDisplay} | Ratio: ${result!.gearRatioDisplay} | Theoretical: ${result!.theoreticalTeethDisplay}`,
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
            Speedometer Gear Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Driven gear teeth · tire · axle
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SpeedometerGearForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <SpeedometerGearResults result={result} />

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
