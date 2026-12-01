'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatLength, formatFractionalInches } from './calculation';
import { HSTForm } from './HSTForm';
import { HSTResults } from './HSTResults';
import {
  METHOD_LABELS,
  createBlankInput,
  createEmptyInput,
  type HSTFieldErrors,
  type HSTInput,
  type HSTResult,
} from './types';
import { validateHSTInputs } from './validation';

function inputsEqual(a: HSTInput, b: HSTInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HalfSquareTriangleCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateHSTInputs(initial);
  const [baseline, setBaseline] = React.useState<HSTInput>(() => initial);
  const [input, setInput] = React.useState<HSTInput>(() => initial);
  const [errors, setErrors] = React.useState<HSTFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<HSTResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: HSTInput) => {
    const validation = validateHSTInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateHSTInputs(fresh);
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
  const blocksPerPair = result?.blocksPerPair ?? 2;

  const summary = shareable
    ? [
        'Half Square Triangle Calculator | Omega Calculators',
        '',
        `Method: ${METHOD_LABELS[result!.constructionMethod]}`,
        `Finished: ${formatLength(result!.finishedSizeIn, input.unit)}`,
        `Unfinished: ${formatLength(result!.unfinishedSizeIn, input.unit)}`,
        `Raw square: ${formatLength(result!.rawSquareSizeIn, input.unit)}${input.unit === 'in' ? ` (≈ ${formatFractionalInches(result!.rawSquareSizeIn)}″)` : ''}`,
        `Diagonal: ${formatLength(result!.finishedDiagonalIn, input.unit)}`,
        `HSTs / pair: ${result!.blocksPerPair}`,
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
            Half Square Triangle Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            HST cutting · diagonals
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HSTForm
          input={input}
          errors={errors}
          blocksPerPair={blocksPerPair}
          onChange={commit}
        />
        <HSTResults
          result={result}
          displayUnit={input.unit}
          showChart={input.showChart}
          onToggleChart={() =>
            commit({ ...input, showChart: !input.showChart })
          }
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
