'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  formatResultSummary,
  pointDmsFromDecimal,
} from './calculation';
import { LatLonDistanceForm } from './LatLonDistanceForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type CoordinateFormat,
  type LatLonDistanceFieldErrors,
  type LatLonDistanceInput,
  type LatLonDistanceResult,
} from './types';
import { evaluateLatLonDistance } from './validation';

function inputsEqual(a: LatLonDistanceInput, b: LatLonDistanceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function LatitudeLongitudeDistanceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateLatLonDistance(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<LatLonDistanceFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<LatLonDistanceResult | null>(
    () => initialEval.result
  );
  const [sectionOpen, setSectionOpen] = React.useState({
    format: true,
    pointA: true,
    pointB: true,
    distance: true,
  });

  const commit = (next: LatLonDistanceInput) => {
    const evaluation = evaluateLatLonDistance(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleFormatChange = (format: CoordinateFormat) => {
    if (format === input.format) return;
    const evaluation = evaluateLatLonDistance(input);
    const c = evaluation.canonical;
    if (c) {
      commit({
        ...input,
        format,
        aLat: String(c.aLat),
        aLon: String(c.aLon),
        bLat: String(c.bLat),
        bLon: String(c.bLon),
        aDms: pointDmsFromDecimal(c.aLat, c.aLon),
        bDms: pointDmsFromDecimal(c.bLat, c.bLon),
      });
      return;
    }
    commit({ ...input, format });
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setBaseline(fresh);
    setSectionOpen({
      format: true,
      pointA: true,
      pointB: true,
      distance: true,
    });
    commit(fresh);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';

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
            Latitude Longitude Distance Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Format · Point A · Point B · great-circle distance
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LatLonDistanceForm
          input={input}
          errors={errors}
          result={result}
          sectionOpen={sectionOpen}
          onChange={commit}
          onFormatChange={handleFormatChange}
          onSectionToggle={(key) =>
            setSectionOpen((s) => ({ ...s, [key]: !s[key] }))
          }
        />
        {result ? (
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
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
