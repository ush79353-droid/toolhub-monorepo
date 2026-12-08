'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { materialFromAreaResult } from './calculation';
import { RoofingForm } from './RoofingForm';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultAreaInput,
  createDefaultMaterialInput,
  type AreaFieldErrors,
  type AreaInput,
  type AreaResult,
  type MaterialFieldErrors,
  type MaterialInput,
  type MaterialResult,
} from './types';
import {
  clearArea,
  clearMaterial,
  evaluateArea,
  evaluateMaterial,
  resetArea,
  resetMaterial,
} from './validation';

function eq<T>(a: T, b: T): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function RoofingCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const a0 = createDefaultAreaInput();
  const m0 = createDefaultMaterialInput();
  const aEval0 = evaluateArea(a0);
  const mEval0 = evaluateMaterial(m0);

  const [aBaseline, setABaseline] = React.useState(() => a0);
  const [mBaseline, setMBaseline] = React.useState(() => m0);
  const [areaDraft, setAreaDraft] = React.useState(() => a0);
  const [materialDraft, setMaterialDraft] = React.useState(() => m0);
  const [areaErrors, setAreaErrors] = React.useState<AreaFieldErrors>(
    () => aEval0.errors,
  );
  const [materialErrors, setMaterialErrors] = React.useState<MaterialFieldErrors>(
    () => mEval0.errors,
  );
  const [areaResult, setAreaResult] = React.useState<AreaResult | null>(
    () => aEval0.result,
  );
  const [materialResult, setMaterialResult] = React.useState<MaterialResult | null>(
    () => mEval0.result,
  );

  const runArea = (next: AreaInput) => {
    const evaluation = evaluateArea(next);
    setAreaDraft(next);
    setAreaErrors(evaluation.errors);
    setAreaResult(evaluation.result);
  };

  const runMaterial = (next: MaterialInput) => {
    const evaluation = evaluateMaterial(next);
    setMaterialDraft(next);
    setMaterialErrors(evaluation.errors);
    setMaterialResult(evaluation.result);
  };

  const handleReload = () => {
    const a = resetArea();
    const m = resetMaterial();
    setABaseline(a);
    setMBaseline(m);
    runArea(a);
    runMaterial(m);
  };

  const handleClearAll = () => {
    const a = clearArea();
    const m = clearMaterial();
    setABaseline(a);
    setMBaseline(m);
    setAreaDraft(a);
    setMaterialDraft(m);
    setAreaErrors({});
    setMaterialErrors({});
    setAreaResult(null);
    setMaterialResult(null);
  };

  const dirty = !eq(areaDraft, aBaseline) || !eq(materialDraft, mBaseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = [areaResult?.summaryText, materialResult?.summaryText]
    .filter(Boolean)
    .join('\n\n');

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
            Roofing Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Roof area + material takeoff · pitch or angle
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-lg border border-sky-200/80 bg-sky-50/90 px-3.5 py-2.5 text-xs leading-relaxed text-sky-950/90">
          Modify the values and click Calculate to estimate roof area and
          materials.
        </div>
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <RoofingForm
          areaInput={areaDraft}
          areaErrors={areaErrors}
          areaResult={areaResult}
          materialInput={materialDraft}
          materialErrors={materialErrors}
          materialResult={materialResult}
          onAreaChange={setAreaDraft}
          onMaterialChange={setMaterialDraft}
          onAreaCalculate={() => runArea(areaDraft)}
          onAreaClear={() => {
            const blank = clearArea();
            setABaseline(blank);
            setAreaDraft(blank);
            setAreaErrors({});
            setAreaResult(null);
          }}
          onMaterialCalculate={() => runMaterial(materialDraft)}
          onMaterialClear={() => {
            const blank = clearMaterial();
            setMBaseline(blank);
            setMaterialDraft(blank);
            setMaterialErrors({});
            setMaterialResult(null);
          }}
          onUseCalculatedArea={() => {
            if (!areaResult) return;
            const next = materialFromAreaResult(areaResult, materialDraft);
            runMaterial(next);
          }}
        />
        {areaResult || materialResult ? (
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
          copyText={summary}
          onReload={handleReload}
          onClear={handleClearAll}
          clearDisabled={!dirty && !areaResult && !materialResult}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
