'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { ShapePanel } from './ShapePanel';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  SHAPE_ORDER,
  createDefaultFields,
  type ShapeFieldErrors,
  type ShapeFields,
  type ShapeId,
  type ShapeResult,
} from './types';
import { clearShape, evaluateShape } from './validation';

type ShapeState = {
  fields: ShapeFields;
  errors: ShapeFieldErrors;
  result: ShapeResult | null;
  baseline: ShapeFields;
};

function initShape(shape: ShapeId): ShapeState {
  const fields = createDefaultFields(shape);
  const evaluation = evaluateShape(shape, fields);
  return {
    fields,
    errors: evaluation.errors,
    result: evaluation.result,
    baseline: fields,
  };
}

function initAll(): Record<ShapeId, ShapeState> {
  const map = {} as Record<ShapeId, ShapeState>;
  for (const shape of SHAPE_ORDER) {
    map[shape] = initShape(shape);
  }
  return map;
}

export function SquareFootageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [states, setStates] = React.useState(initAll);

  const commit = (shape: ShapeId, fields: ShapeFields) => {
    const evaluation = evaluateShape(shape, fields);
    setStates((prev) => ({
      ...prev,
      [shape]: {
        ...prev[shape],
        fields,
        errors: evaluation.errors,
        result: evaluation.result,
      },
    }));
  };

  const handleClearShape = (shape: ShapeId) => {
    const blank = clearShape(shape);
    setStates((prev) => ({
      ...prev,
      [shape]: {
        ...prev[shape],
        baseline: blank,
      },
    }));
    commit(shape, blank);
  };

  const handleReloadAll = () => {
    setStates(initAll());
  };

  const handleClearAll = () => {
    const next = {} as Record<ShapeId, ShapeState>;
    for (const shape of SHAPE_ORDER) {
      const blank = clearShape(shape);
      const evaluation = evaluateShape(shape, blank);
      next[shape] = {
        fields: blank,
        errors: evaluation.errors,
        result: evaluation.result,
        baseline: blank,
      };
    }
    setStates(next);
  };

  const dirty = SHAPE_ORDER.some(
    (s) => JSON.stringify(states[s].fields) !== JSON.stringify(states[s].baseline),
  );

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const summaries = SHAPE_ORDER.map((s) => states[s].result?.summaryText)
    .filter(Boolean)
    .join('\n\n---\n\n');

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
            Square Footage Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Nine shapes · quantity · optional cost
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="rounded-xl border border-sky-200/80 bg-sky-50/80 px-3.5 py-3 text-xs leading-relaxed text-sky-950/90">
          Modify the values on each shape to calculate area. Complex lots can be
          split into simple shapes and added together.
        </div>
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

        <div className="space-y-5">
          {SHAPE_ORDER.map((shape) => (
            <ShapePanel
              key={shape}
              shape={shape}
              fields={states[shape].fields}
              errors={states[shape].errors}
              result={states[shape].result}
              onChange={(fields) => commit(shape, fields)}
              onClear={() => handleClearShape(shape)}
            />
          ))}
        </div>

        <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summaries || metadata.title}
          copyText={summaries}
          onReload={handleReloadAll}
          onClear={handleClearAll}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
