'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMeasurement, fmt } from './calculation';
import { CurtainPanelForm } from './CurtainPanelForm';
import { CurtainPanelResults } from './CurtainPanelResults';
import {
  createBlankInput,
  createEmptyInput,
  type CurtainPanelFieldErrors,
  type CurtainPanelInput,
  type CurtainPanelResult,
} from './types';
import { validateCurtainPanelInputs } from './validation';

function inputsEqual(a: CurtainPanelInput, b: CurtainPanelInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CurtainPanelCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateCurtainPanelInputs(initial);
  const [baseline, setBaseline] = React.useState<CurtainPanelInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<CurtainPanelInput>(() => initial);
  const [errors, setErrors] = React.useState<CurtainPanelFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<CurtainPanelResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: CurtainPanelInput) => {
    const validation = validateCurtainPanelInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateCurtainPanelInputs(fresh);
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
        'Curtain Panel Calculator | Omega Calculators',
        '',
        `Coverage: ${formatMeasurement(result!.totalCoverageWidthCm, input.unit)}`,
        `Cut/panel: ${formatMeasurement(result!.cutWidthPerPanelCm, input.unit)} × ${formatMeasurement(result!.cutLengthPerDropCm, input.unit)}`,
        `Drops: ${result!.fabricDropsPerPanel}/panel · ${result!.totalFabricDrops} total`,
        `Fabric: ${fmt(result!.totalFabricMeters, 2)} m · buy ${fmt(result!.recommendedPurchaseYards, 2)} yd`,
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
            Curtain Panel Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Fullness · drops · yardage
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CurtainPanelForm input={input} errors={errors} onChange={commit} />
        <CurtainPanelResults result={result} displayUnit={input.unit} />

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
