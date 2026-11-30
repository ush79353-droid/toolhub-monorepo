'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatVolumeDisplay } from './calculation';
import { DilutionRatioForm } from './DilutionRatioForm';
import { DilutionRatioResults } from './DilutionRatioResults';
import {
  CONVENTION_LABELS,
  createBlankInput,
  createEmptyInput,
  type DilutionRatioFieldErrors,
  type DilutionRatioInput,
  type DilutionRatioResult,
} from './types';
import { evaluateDilution } from './validation';

function inputsEqual(a: DilutionRatioInput, b: DilutionRatioInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function DilutionRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateDilution(initial);
  const [baseline, setBaseline] = React.useState<DilutionRatioInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<DilutionRatioInput>(() => initial);
  const [errors, setErrors] = React.useState<DilutionRatioFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<DilutionRatioResult | null>(
    () => initialEval.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: DilutionRatioInput) => {
    const evaluation = evaluateDilution(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateDilution(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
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
        'Dilution Ratio Calculator | Omega Calculators',
        '',
        `Convention: ${CONVENTION_LABELS[result!.convention]}`,
        `Ratio: ${result!.concentrateParts}:${result!.otherParts}`,
        `Concentrate: ${formatVolumeDisplay(result!.concentrateVolumeLiters, result!.volumeUnit)}`,
        `Solvent: ${formatVolumeDisplay(result!.solventVolumeLiters, result!.volumeUnit)}`,
        `Final: ${formatVolumeDisplay(result!.finalVolumeLiters, result!.volumeUnit)}`,
        `Concentrate %: ${result!.concentratePercentage.toFixed(2)}%`,
        `Solvent %: ${result!.solventPercentage.toFixed(2)}%`,
        `Dilution factor: ${result!.dilutionFactor.toFixed(4)}`,
        `c:s ${result!.concentrateToSolventRatio} · c:f ${result!.concentrateToFinalRatio}`,
        '',
        'Mixing quantities only — follow product labels and safety guidance.',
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
            Dilution Ratio Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Concentrate · solvent · mixing volumes
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DilutionRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <DilutionRatioResults result={result} />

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
