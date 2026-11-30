'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { fmt } from './calculation';
import { WheelHorsepowerForm } from './WheelHorsepowerForm';
import { WheelHorsepowerResults } from './WheelHorsepowerResults';
import {
  createBlankInput,
  createEmptyInput,
  type WheelHorsepowerFieldErrors,
  type WheelHorsepowerInput,
  type WheelHorsepowerResult,
} from './types';
import { validateWheelHorsepowerInputs } from './validation';

function inputsEqual(
  a: WheelHorsepowerInput,
  b: WheelHorsepowerInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function WheelHorsepowerCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateWheelHorsepowerInputs(initial);
  const [baseline, setBaseline] = React.useState<WheelHorsepowerInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<WheelHorsepowerInput>(
    () => initial,
  );
  const [errors, setErrors] = React.useState<WheelHorsepowerFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<WheelHorsepowerResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: WheelHorsepowerInput) => {
    const validation = validateWheelHorsepowerInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateWheelHorsepowerInputs(fresh);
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
        'Wheel Horsepower Calculator | Omega Calculators',
        '',
        `Engine Power: ${result!.engineDisplay} | Drivetrain Efficiency: ${fmt(result!.overallEfficiencyPercent, 2)}% | Wheel Power: ${result!.wheelDisplay} | Power Loss: ${result!.lossDisplay}`,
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
            Wheel Horsepower Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            WHP · drivetrain loss
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WheelHorsepowerForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <WheelHorsepowerResults result={result} />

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
