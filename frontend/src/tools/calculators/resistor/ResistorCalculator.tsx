'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  formatColorSummary,
  formatConductorSummary,
  formatNetworkSummary,
} from './calculation';
import { ResistorForm } from './ResistorForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createDefaultInput,
  type ColorCodeInput,
  type ColorCodeResult,
  type ConductorInput,
  type ConductorResult,
  type NetworkResult,
  type ResistorCalculatorInput,
  type ResistorFieldErrors,
  type SeriesParallelInput,
} from './types';
import {
  clearAllResistors,
  clearColor,
  clearConductor,
  clearParallel,
  clearSeries,
  evaluateColorCode,
  evaluateConductor,
  evaluateParallel,
  evaluateSeries,
  resetResistorCalculator,
} from './validation';

function inputsEqual(
  a: ResistorCalculatorInput,
  b: ResistorCalculatorInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ResistorCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initColor = evaluateColorCode(initial.color);
  const initPar = evaluateParallel(initial.parallel);
  const initSer = evaluateSeries(initial.series);
  const initCond = evaluateConductor(initial.conductor);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<ResistorFieldErrors>(() => ({
    ...initColor.errors,
    ...initPar.errors,
    ...initSer.errors,
    ...initCond.errors,
  }));
  const [colorResult, setColorResult] = React.useState<ColorCodeResult | null>(
    () => initColor.result,
  );
  const [parallelResult, setParallelResult] =
    React.useState<NetworkResult | null>(() => initPar.result);
  const [seriesResult, setSeriesResult] = React.useState<NetworkResult | null>(
    () => initSer.result,
  );
  const [conductorResult, setConductorResult] =
    React.useState<ConductorResult | null>(() => initCond.result);

  const commit = (next: ResistorCalculatorInput) => {
    const c = evaluateColorCode(next.color);
    const p = evaluateParallel(next.parallel);
    const s = evaluateSeries(next.series);
    const d = evaluateConductor(next.conductor);
    setInput(next);
    setErrors({ ...c.errors, ...p.errors, ...s.errors, ...d.errors });
    setColorResult(c.result);
    setParallelResult(p.result);
    setSeriesResult(s.result);
    setConductorResult(d.result);
  };

  const handleReload = () => {
    const fresh = resetResistorCalculator();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClearAll = () => {
    const blank = clearAllResistors();
    setBaseline(blank);
    commit(blank);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const parts: string[] = [];
  if (colorResult) parts.push(formatColorSummary(colorResult, pageUrl));
  if (parallelResult) parts.push(formatNetworkSummary(parallelResult, pageUrl));
  if (seriesResult) parts.push(formatNetworkSummary(seriesResult, pageUrl));
  if (conductorResult) {
    parts.push(formatConductorSummary(conductorResult, pageUrl));
  }
  const summary =
    parts.length > 0 ? parts.join('\n\n') : `${metadata.title}\n${pageUrl}`;
  const copyText =
    [
      colorResult?.summaryText,
      parallelResult?.summaryText,
      seriesResult?.summaryText,
      conductorResult?.summaryText,
    ]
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
            Resistor Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Color code · series · parallel · conductor
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ResistorForm
          color={input.color}
          parallel={input.parallel}
          series={input.series}
          conductor={input.conductor}
          colorResult={colorResult}
          parallelResult={parallelResult}
          seriesResult={seriesResult}
          conductorResult={conductorResult}
          errors={errors}
          onColorChange={(color: ColorCodeInput) => commit({ ...input, color })}
          onParallelChange={(parallel: SeriesParallelInput) =>
            commit({ ...input, parallel })
          }
          onSeriesChange={(series: SeriesParallelInput) =>
            commit({ ...input, series })
          }
          onConductorChange={(conductor: ConductorInput) =>
            commit({ ...input, conductor })
          }
          onClearColor={() => commit(clearColor(input))}
          onClearParallel={() => commit(clearParallel(input))}
          onClearSeries={() => commit(clearSeries(input))}
          onClearConductor={() => commit(clearConductor(input))}
        />
        {(colorResult || parallelResult || seriesResult || conductorResult) ? (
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
