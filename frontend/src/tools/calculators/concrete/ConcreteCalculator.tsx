'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  CurbModule,
  CylinderModule,
  SlabModule,
  StairsModule,
  TubeModule,
} from './ConcreteModules';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultCurb,
  createDefaultCylinder,
  createDefaultSlab,
  createDefaultStairs,
  createDefaultTube,
  type ConcreteVolumeResult,
  type CurbInput,
  type CylinderInput,
  type FieldErrors,
  type SlabInput,
  type StairsInput,
  type TubeInput,
} from './types';
import {
  clearCurb,
  clearCylinder,
  clearSlab,
  clearStairs,
  clearTube,
  evaluateCurb,
  evaluateCylinder,
  evaluateSlab,
  evaluateStairs,
  evaluateTube,
  resetCurb,
  resetCylinder,
  resetSlab,
  resetStairs,
  resetTube,
} from './validation';

function eq<T>(a: T, b: T): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ConcreteCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';

  const slab0 = createDefaultSlab();
  const cyl0 = createDefaultCylinder();
  const tube0 = createDefaultTube();
  const curb0 = createDefaultCurb();
  const stairs0 = createDefaultStairs();

  const [slabBase, setSlabBase] = React.useState(() => slab0);
  const [cylBase, setCylBase] = React.useState(() => cyl0);
  const [tubeBase, setTubeBase] = React.useState(() => tube0);
  const [curbBase, setCurbBase] = React.useState(() => curb0);
  const [stairsBase, setStairsBase] = React.useState(() => stairs0);

  const [slab, setSlab] = React.useState(() => slab0);
  const [cyl, setCyl] = React.useState(() => cyl0);
  const [tube, setTube] = React.useState(() => tube0);
  const [curb, setCurb] = React.useState(() => curb0);
  const [stairs, setStairs] = React.useState(() => stairs0);

  const [slabErr, setSlabErr] = React.useState<FieldErrors>({});
  const [cylErr, setCylErr] = React.useState<FieldErrors>({});
  const [tubeErr, setTubeErr] = React.useState<FieldErrors>({});
  const [curbErr, setCurbErr] = React.useState<FieldErrors>({});
  const [stairsErr, setStairsErr] = React.useState<FieldErrors>({});

  const [slabRes, setSlabRes] = React.useState<ConcreteVolumeResult | null>(
    null,
  );
  const [cylRes, setCylRes] = React.useState<ConcreteVolumeResult | null>(null);
  const [tubeRes, setTubeRes] = React.useState<ConcreteVolumeResult | null>(
    null,
  );
  const [curbRes, setCurbRes] = React.useState<ConcreteVolumeResult | null>(
    null,
  );
  const [stairsRes, setStairsRes] = React.useState<ConcreteVolumeResult | null>(
    null,
  );

  // Invalidate stale results when inputs change after a calculate
  const onSlabChange = (next: SlabInput) => {
    setSlab(next);
    if (slabRes) setSlabRes(null);
  };
  const onCylChange = (next: CylinderInput) => {
    setCyl(next);
    if (cylRes) setCylRes(null);
  };
  const onTubeChange = (next: TubeInput) => {
    setTube(next);
    if (tubeRes) setTubeRes(null);
  };
  const onCurbChange = (next: CurbInput) => {
    setCurb(next);
    if (curbRes) setCurbRes(null);
  };
  const onStairsChange = (next: StairsInput) => {
    setStairs(next);
    if (stairsRes) setStairsRes(null);
  };

  const runSlab = () => {
    const e = evaluateSlab(slab);
    setSlabErr(e.errors);
    setSlabRes(e.result);
  };
  const runCyl = () => {
    const e = evaluateCylinder(cyl);
    setCylErr(e.errors);
    setCylRes(e.result);
  };
  const runTube = () => {
    const e = evaluateTube(tube);
    setTubeErr(e.errors);
    setTubeRes(e.result);
  };
  const runCurb = () => {
    const e = evaluateCurb(curb);
    setCurbErr(e.errors);
    setCurbRes(e.result);
  };
  const runStairs = () => {
    const e = evaluateStairs(stairs);
    setStairsErr(e.errors);
    setStairsRes(e.result);
  };

  const handleReload = () => {
    const s = resetSlab();
    const c = resetCylinder();
    const t = resetTube();
    const g = resetCurb();
    const st = resetStairs();
    setSlabBase(s);
    setCylBase(c);
    setTubeBase(t);
    setCurbBase(g);
    setStairsBase(st);
    setSlab(s);
    setCyl(c);
    setTube(t);
    setCurb(g);
    setStairs(st);
    setSlabErr({});
    setCylErr({});
    setTubeErr({});
    setCurbErr({});
    setStairsErr({});
    setSlabRes(null);
    setCylRes(null);
    setTubeRes(null);
    setCurbRes(null);
    setStairsRes(null);
  };

  const handleClearAll = () => {
    const s = clearSlab();
    const c = clearCylinder();
    const t = clearTube();
    const g = clearCurb();
    const st = clearStairs();
    setSlabBase(s);
    setCylBase(c);
    setTubeBase(t);
    setCurbBase(g);
    setStairsBase(st);
    setSlab(s);
    setCyl(c);
    setTube(t);
    setCurb(g);
    setStairs(st);
    setSlabErr({});
    setCylErr({});
    setTubeErr({});
    setCurbErr({});
    setStairsErr({});
    setSlabRes(null);
    setCylRes(null);
    setTubeRes(null);
    setCurbRes(null);
    setStairsRes(null);
  };

  const dirty =
    !eq(slab, slabBase) ||
    !eq(cyl, cylBase) ||
    !eq(tube, tubeBase) ||
    !eq(curb, curbBase) ||
    !eq(stairs, stairsBase);

  const anyResult = slabRes || cylRes || tubeRes || curbRes || stairsRes;
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = [
    slabRes?.summaryText,
    cylRes?.summaryText,
    tubeRes?.summaryText,
    curbRes?.summaryText,
    stairsRes?.summaryText,
  ]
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
            Concrete Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Five independent volume modules · optional density &amp; bags
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-8 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

        <SlabModule
          input={slab}
          errors={slabErr}
          result={slabRes}
          onChange={onSlabChange}
          onCalculate={runSlab}
          onClear={() => {
            const blank = clearSlab();
            setSlabBase(blank);
            setSlab(blank);
            setSlabErr({});
            setSlabRes(null);
          }}
        />
        <CylinderModule
          input={cyl}
          errors={cylErr}
          result={cylRes}
          onChange={onCylChange}
          onCalculate={runCyl}
          onClear={() => {
            const blank = clearCylinder();
            setCylBase(blank);
            setCyl(blank);
            setCylErr({});
            setCylRes(null);
          }}
        />
        <TubeModule
          input={tube}
          errors={tubeErr}
          result={tubeRes}
          onChange={onTubeChange}
          onCalculate={runTube}
          onClear={() => {
            const blank = clearTube();
            setTubeBase(blank);
            setTube(blank);
            setTubeErr({});
            setTubeRes(null);
          }}
        />
        <CurbModule
          input={curb}
          errors={curbErr}
          result={curbRes}
          onChange={onCurbChange}
          onCalculate={runCurb}
          onClear={() => {
            const blank = clearCurb();
            setCurbBase(blank);
            setCurb(blank);
            setCurbErr({});
            setCurbRes(null);
          }}
        />
        <StairsModule
          input={stairs}
          errors={stairsErr}
          result={stairsRes}
          onChange={onStairsChange}
          onCalculate={runStairs}
          onClear={() => {
            const blank = clearStairs();
            setStairsBase(blank);
            setStairs(blank);
            setStairsErr({});
            setStairsRes(null);
          }}
        />

        {anyResult ? (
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
          clearDisabled={!dirty && !anyResult}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
