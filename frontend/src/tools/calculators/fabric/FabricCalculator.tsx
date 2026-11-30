'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatLength, fmt } from './calculation';
import { FabricForm } from './FabricForm';
import { FabricResults } from './FabricResults';
import {
  createBlankInput,
  createEmptyInput,
  type FabricFieldErrors,
  type FabricInput,
  type FabricResult,
} from './types';
import { validateFabricInputs } from './validation';

function inputsEqual(a: FabricInput, b: FabricInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function FabricCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateFabricInputs(initial);
  const [baseline, setBaseline] = React.useState<FabricInput>(() => initial);
  const [input, setInput] = React.useState<FabricInput>(() => initial);
  const [errors, setErrors] = React.useState<FabricFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<FabricResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: FabricInput) => {
    const validation = validateFabricInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateFabricInputs(fresh);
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
  const shareable = result != null && result.piecesAcross > 0;

  const summary = shareable
    ? [
        'Fabric Calculator | Omega Calculators',
        '',
        `Fabric width: ${input.fabricWidth} ${input.unit}`,
        `Piece: ${input.pieceWidth} × ${input.pieceLength} ${input.unit}`,
        `Pieces: ${input.numberOfPieces}`,
        `Across: ${result!.piecesAcross} · Rows: ${result!.rowsRequired}`,
        `Purchase: ${formatLength(result!.adjustedFabricLengthMm, input.unit)} (${fmt(result!.fabricYards, 3)} yd)`,
        `Utilization: ${fmt(result!.utilizationPercent, 1)}%`,
        '',
        ...result!.formulaSteps,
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
            Fabric Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Yardage · cutting layout
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <FabricForm input={input} errors={errors} onChange={commit} />
        <FabricResults result={result} displayUnit={input.unit} />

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
