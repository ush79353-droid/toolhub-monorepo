'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  convertAcAreaUnit,
  convertAcCeilingUnit,
  convertGeneralLengthUnit,
  convertGeneralTempUnit,
  formatAcSummary,
  formatGeneralSummary,
} from './calculation';
import { BtuForm } from './BtuForm';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultInput,
  type AcBtuInput,
  type AcBtuResult,
  type AreaUnit,
  type BtuCalculatorInput,
  type BtuFieldErrors,
  type GeneralBtuInput,
  type GeneralBtuResult,
  type LengthUnit,
  type TempDiffUnit,
} from './types';
import {
  clearAcCalculator,
  clearBtuCalculator,
  clearGeneralCalculator,
  evaluateAcBtu,
  evaluateGeneralBtu,
  resetBtuCalculator,
} from './validation';

function inputsEqual(a: BtuCalculatorInput, b: BtuCalculatorInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BtuCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialAc = evaluateAcBtu(initial.ac);
  const initialGen = evaluateGeneralBtu(initial.general);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [acErrors, setAcErrors] = React.useState<BtuFieldErrors>(
    () => initialAc.errors,
  );
  const [genErrors, setGenErrors] = React.useState<BtuFieldErrors>(
    () => initialGen.errors,
  );
  const [acResult, setAcResult] = React.useState<AcBtuResult | null>(
    () => initialAc.result,
  );
  const [genResult, setGenResult] = React.useState<GeneralBtuResult | null>(
    () => initialGen.result,
  );

  const commit = (next: BtuCalculatorInput) => {
    const acEval = evaluateAcBtu(next.ac);
    const genEval = evaluateGeneralBtu(next.general);
    setInput(next);
    setAcErrors(acEval.errors);
    setGenErrors(genEval.errors);
    setAcResult(acEval.result);
    setGenResult(genEval.result);
  };

  const handleAcChange = (ac: AcBtuInput) => {
    commit({ ...input, ac });
  };

  const handleGeneralChange = (general: GeneralBtuInput) => {
    commit({ ...input, general });
  };

  const handleReload = () => {
    const fresh = resetBtuCalculator();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClearAll = () => {
    const blank = clearBtuCalculator();
    setBaseline(blank);
    commit(blank);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const summaryParts: string[] = [];
  if (acResult) summaryParts.push(formatAcSummary(acResult, pageUrl));
  if (genResult) summaryParts.push(formatGeneralSummary(genResult, pageUrl));
  const summary =
    summaryParts.length > 0
      ? summaryParts.join('\n\n')
      : `${metadata.title}\n${pageUrl}`;
  const copyText =
    [acResult?.summaryText, genResult?.summaryText]
      .filter(Boolean)
      .join(' · ') || summary;

  const dirty = !inputsEqual(input, baseline);

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            BTU Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            AC sizing · general heating/cooling
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <BtuForm
          ac={input.ac}
          general={input.general}
          acErrors={acErrors}
          genErrors={genErrors}
          acResult={acResult}
          genResult={genResult}
          onAcChange={handleAcChange}
          onGeneralChange={handleGeneralChange}
          onClearAc={() => commit(clearAcCalculator(input))}
          onClearGeneral={() => commit(clearGeneralCalculator(input))}
          onConvertAcArea={(unit: AreaUnit) =>
            handleAcChange(convertAcAreaUnit(input.ac, unit))
          }
          onConvertAcCeiling={(unit: LengthUnit) =>
            handleAcChange(convertAcCeilingUnit(input.ac, unit))
          }
          onConvertGenLength={(unit: LengthUnit) =>
            handleGeneralChange(convertGeneralLengthUnit(input.general, unit))
          }
          onConvertGenTemp={(unit: TempDiffUnit) =>
            handleGeneralChange(convertGeneralTempUnit(input.general, unit))
          }
        />
        {(acResult || genResult) ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={copyText}
          onReload={handleReload}
          onClear={handleClearAll}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
