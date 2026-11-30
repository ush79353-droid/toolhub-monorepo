'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatLength, fmt } from './calculation';
import { HexagonQuiltForm } from './HexagonQuiltForm';
import { HexagonQuiltResults } from './HexagonQuiltResults';
import {
  createBlankInput,
  createEmptyInput,
  type HexagonQuiltFieldErrors,
  type HexagonQuiltInput,
  type HexagonQuiltResult,
} from './types';
import { validateQuiltInputs } from './validation';

function inputsEqual(a: HexagonQuiltInput, b: HexagonQuiltInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HexagonQuiltCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateQuiltInputs(initial);
  const [baseline, setBaseline] = React.useState<HexagonQuiltInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<HexagonQuiltInput>(() => initial);
  const [errors, setErrors] = React.useState<HexagonQuiltFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<HexagonQuiltResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: HexagonQuiltInput) => {
    const validation = validateQuiltInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateQuiltInputs(fresh);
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
        'Hexagon Quilt Calculator | Omega Calculators',
        '',
        `Desired: ${formatLength(result!.desiredWidthCm, input.quiltUnit)} × ${formatLength(result!.desiredLengthCm, input.quiltUnit)}`,
        `Hex side: ${fmt(result!.sideLengthCm, 2)} cm`,
        `Columns × rows: ${result!.columns} × ${result!.rows}`,
        `Full hexagons: ${result!.fullHexagons}`,
        `Half hexagons: ${result!.halfHexagons} (V ${result!.verticalHalfHexagons} + H ${result!.horizontalHalfHexagons})`,
        `Equivalent: ${fmt(result!.equivalentHexagons, 1)}`,
        `Actual top: ${formatLength(result!.actualWidthCm, input.quiltUnit)} × ${formatLength(result!.actualLengthCm, input.quiltUnit)}`,
        '',
        result!.explanation,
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
            Hexagon Quilt Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Layout · fabric estimate
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HexagonQuiltForm input={input} errors={errors} onChange={commit} />
        <HexagonQuiltResults
          result={result}
          displayUnit={input.quiltUnit}
          showPreview={input.showPreview}
          onTogglePreview={() =>
            commit({ ...input, showPreview: !input.showPreview })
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
