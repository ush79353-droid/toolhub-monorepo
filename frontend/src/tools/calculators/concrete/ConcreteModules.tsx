'use client';

import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import type { ConcreteVolumeResult, FieldErrors } from './types';
import { TYPICAL_CONCRETE_DENSITY_KG_M3 } from './types';
import {
  LENGTH_OPTIONS,
  formatNum,
  type LengthUnit,
} from './units';
import {
  CurbDiagram,
  CylinderDiagram,
  SlabDiagram,
  StairsDiagram,
  TubeDiagram,
} from './diagrams';
import type {
  CurbInput,
  CylinderInput,
  SlabInput,
  StairsInput,
  TubeInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const btnGreen = 'bg-emerald-600 text-white hover:bg-emerald-700';
const h2 = 'text-base font-semibold text-sky-800';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function DimField({
  id,
  label,
  value,
  unit,
  onValue,
  onUnit,
  error,
}: {
  id: string;
  label: string;
  value: string;
  unit: LengthUnit;
  onValue: (v: string) => void;
  onUnit: (u: LengthUnit) => void;
  error?: string;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onValue(e.target.value)}
        />
        <select
          className={`${selectClass} w-[4.5rem] shrink-0`}
          value={unit}
          aria-label={`${label} unit`}
          onChange={(e) => onUnit(e.target.value as LengthUnit)}
        >
          {LENGTH_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function OptionalExtras({
  prefix,
  densityKgM3,
  bagYieldM3,
  onDensity,
  onBagYield,
}: {
  prefix: string;
  densityKgM3: string;
  bagYieldM3: string;
  onDensity: (v: string) => void;
  onBagYield: (v: string) => void;
}) {
  return (
    <details className="rounded-lg border border-border/70 bg-white/60 px-3 py-2 text-sm">
      <summary className="cursor-pointer text-xs font-medium text-accent">
        Optional weight &amp; bags
      </summary>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`${prefix}-dens`}>
            Density (kg/m³)
          </label>
          <input
            id={`${prefix}-dens`}
            className={inputClass}
            inputMode="decimal"
            value={densityKgM3}
            placeholder={`e.g. ${TYPICAL_CONCRETE_DENSITY_KG_M3}`}
            onChange={(e) => onDensity(e.target.value)}
          />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Typical Portland concrete ≈ {TYPICAL_CONCRETE_DENSITY_KG_M3} kg/m³ —
            enter only if you want a weight estimate.
          </p>
        </div>
        <div>
          <label className={labelClass} htmlFor={`${prefix}-bag`}>
            Bag yield (m³)
          </label>
          <input
            id={`${prefix}-bag`}
            className={inputClass}
            inputMode="decimal"
            value={bagYieldM3}
            placeholder="m³ per bag"
            onChange={(e) => onBagYield(e.target.value)}
          />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Bags = ceil(total volume ÷ yield). No default bag size assumed.
          </p>
        </div>
      </div>
    </details>
  );
}

function ResultsCard({ result }: { result: ConcreteVolumeResult }) {
  return (
    <div
      className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4"
      aria-live="polite"
    >
      <p className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
        Calculated Result
      </p>
      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {result.primaryLabel}
      </p>
      <p className="mt-1 text-2xl font-semibold text-accent">
        {result.primaryValue}
      </p>
      <dl className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Per structure</dt>
          <dd className="font-medium text-accent">
            {formatNum(result.volumeOneM3, 6)} m³
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Quantity</dt>
          <dd className="font-medium text-accent">{result.quantity}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Cubic feet</dt>
          <dd className="font-medium text-accent">
            {formatNum(result.volumeFt3, 4)} ft³
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Cubic yards</dt>
          <dd className="font-medium text-accent">
            {formatNum(result.volumeYd3, 4)} yd³
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Liters</dt>
          <dd className="font-medium text-accent">
            {formatNum(result.volumeL, 2)} L
          </dd>
        </div>
        {result.crossSectionM2 != null ? (
          <div>
            <dt className="text-muted-foreground">Cross-section</dt>
            <dd className="font-medium text-accent">
              {formatNum(result.crossSectionM2, 6)} m²
            </dd>
          </div>
        ) : null}
        {result.weightKg != null ? (
          <div>
            <dt className="text-muted-foreground">Estimated weight</dt>
            <dd className="font-medium text-accent">
              {formatNum(result.weightKg, 2)} kg
              {result.densityNote ? (
                <span className="block text-xs font-normal text-muted-foreground">
                  {result.densityNote}
                </span>
              ) : null}
            </dd>
          </div>
        ) : null}
        {result.bags != null ? (
          <div>
            <dt className="text-muted-foreground">Bags (rounded up)</dt>
            <dd className="font-medium text-accent">
              {result.bags} @ {formatNum(result.bagYieldM3!, 6)} m³/bag
            </dd>
          </div>
        ) : null}
      </dl>
      <p className="mt-3 text-xs text-muted-foreground">{result.formula}</p>
    </div>
  );
}

function ModuleShell({
  title,
  diagram,
  children,
}: {
  title: string;
  diagram: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className={h2}>{title}</h2>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_160px] lg:items-start">
        <div className={panelClass}>{children}</div>
        <div className="mx-auto w-full max-w-[180px] rounded-xl border border-border bg-white p-2">
          {diagram}
        </div>
      </div>
    </section>
  );
}

function Actions({
  onCalculate,
  onClear,
  formError,
}: {
  onCalculate: () => void;
  onClear: () => void;
  formError?: string;
}) {
  return (
    <>
      <FieldError message={formError} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" className={btnGreen} onClick={onCalculate}>
          Calculate
        </Button>
        <Button type="button" variant="outline" onClick={onClear}>
          Clear
        </Button>
      </div>
    </>
  );
}

/* ——— Module 1: Slab ——— */

export function SlabModule({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: {
  input: SlabInput;
  errors: FieldErrors;
  result: ConcreteVolumeResult | null;
  onChange: (next: SlabInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const set = (patch: Partial<SlabInput>) => onChange({ ...input, ...patch });
  return (
    <ModuleShell title="Slabs, Square Footings, or Walls" diagram={<SlabDiagram className="h-auto w-full" />}>
      <div className="grid gap-3 sm:grid-cols-2">
        <DimField
          id="slab-l"
          label="Length (l)"
          value={input.length}
          unit={input.lengthUnit}
          onValue={(length) => set({ length })}
          onUnit={(lengthUnit) => set({ lengthUnit })}
        />
        <DimField
          id="slab-w"
          label="Width (w)"
          value={input.width}
          unit={input.widthUnit}
          onValue={(width) => set({ width })}
          onUnit={(widthUnit) => set({ widthUnit })}
        />
        <DimField
          id="slab-h"
          label="Thickness or Height (h)"
          value={input.height}
          unit={input.heightUnit}
          onValue={(height) => set({ height })}
          onUnit={(heightUnit) => set({ heightUnit })}
        />
        <div>
          <label className={labelClass} htmlFor="slab-q">
            Quantity
          </label>
          <input
            id="slab-q"
            className={inputClass}
            inputMode="numeric"
            value={input.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
          />
        </div>
      </div>
      <OptionalExtras
        prefix="slab"
        densityKgM3={input.densityKgM3}
        bagYieldM3={input.bagYieldM3}
        onDensity={(densityKgM3) => set({ densityKgM3 })}
        onBagYield={(bagYieldM3) => set({ bagYieldM3 })}
      />
      <Actions
        onCalculate={onCalculate}
        onClear={onClear}
        formError={errors.form}
      />
      {result ? <ResultsCard result={result} /> : null}
    </ModuleShell>
  );
}

/* ——— Module 2: Cylinder ——— */

export function CylinderModule({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: {
  input: CylinderInput;
  errors: FieldErrors;
  result: ConcreteVolumeResult | null;
  onChange: (next: CylinderInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const set = (patch: Partial<CylinderInput>) =>
    onChange({ ...input, ...patch });
  return (
    <ModuleShell
      title="Hole, Column, or Round Footings"
      diagram={<CylinderDiagram className="h-auto w-full" />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <DimField
          id="cyl-d"
          label="Diameter (d)"
          value={input.diameter}
          unit={input.diameterUnit}
          onValue={(diameter) => set({ diameter })}
          onUnit={(diameterUnit) => set({ diameterUnit })}
        />
        <DimField
          id="cyl-h"
          label="Depth or Height (h)"
          value={input.height}
          unit={input.heightUnit}
          onValue={(height) => set({ height })}
          onUnit={(heightUnit) => set({ heightUnit })}
        />
        <div>
          <label className={labelClass} htmlFor="cyl-q">
            Quantity
          </label>
          <input
            id="cyl-q"
            className={inputClass}
            inputMode="numeric"
            value={input.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
          />
        </div>
      </div>
      <OptionalExtras
        prefix="cyl"
        densityKgM3={input.densityKgM3}
        bagYieldM3={input.bagYieldM3}
        onDensity={(densityKgM3) => set({ densityKgM3 })}
        onBagYield={(bagYieldM3) => set({ bagYieldM3 })}
      />
      <Actions
        onCalculate={onCalculate}
        onClear={onClear}
        formError={errors.form}
      />
      {result ? <ResultsCard result={result} /> : null}
    </ModuleShell>
  );
}

/* ——— Module 3: Tube ——— */

export function TubeModule({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: {
  input: TubeInput;
  errors: FieldErrors;
  result: ConcreteVolumeResult | null;
  onChange: (next: TubeInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const set = (patch: Partial<TubeInput>) => onChange({ ...input, ...patch });
  return (
    <ModuleShell
      title="Circular Slab or Tube"
      diagram={<TubeDiagram className="h-auto w-full" />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <DimField
          id="tube-d1"
          label="Outer Diameter (d1)"
          value={input.outerDiameter}
          unit={input.outerUnit}
          onValue={(outerDiameter) => set({ outerDiameter })}
          onUnit={(outerUnit) => set({ outerUnit })}
        />
        <DimField
          id="tube-d2"
          label="Inner Diameter (d2)"
          value={input.innerDiameter}
          unit={input.innerUnit}
          onValue={(innerDiameter) => set({ innerDiameter })}
          onUnit={(innerUnit) => set({ innerUnit })}
        />
        <DimField
          id="tube-h"
          label="Length or Height (h)"
          value={input.height}
          unit={input.heightUnit}
          onValue={(height) => set({ height })}
          onUnit={(heightUnit) => set({ heightUnit })}
        />
        <div>
          <label className={labelClass} htmlFor="tube-q">
            Quantity
          </label>
          <input
            id="tube-q"
            className={inputClass}
            inputMode="numeric"
            value={input.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
          />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Set inner diameter to 0 for a solid circular slab.
      </p>
      <OptionalExtras
        prefix="tube"
        densityKgM3={input.densityKgM3}
        bagYieldM3={input.bagYieldM3}
        onDensity={(densityKgM3) => set({ densityKgM3 })}
        onBagYield={(bagYieldM3) => set({ bagYieldM3 })}
      />
      <Actions
        onCalculate={onCalculate}
        onClear={onClear}
        formError={errors.form}
      />
      {result ? <ResultsCard result={result} /> : null}
    </ModuleShell>
  );
}

/* ——— Module 4: Curb ——— */

export function CurbModule({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: {
  input: CurbInput;
  errors: FieldErrors;
  result: ConcreteVolumeResult | null;
  onChange: (next: CurbInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const set = (patch: Partial<CurbInput>) => onChange({ ...input, ...patch });
  return (
    <ModuleShell
      title="Curb and Gutter Barrier"
      diagram={<CurbDiagram className="h-auto w-full" />}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <DimField
          id="curb-cd"
          label="Curb Depth"
          value={input.curbDepth}
          unit={input.curbDepthUnit}
          onValue={(curbDepth) => set({ curbDepth })}
          onUnit={(curbDepthUnit) => set({ curbDepthUnit })}
        />
        <DimField
          id="curb-gw"
          label="Gutter Width"
          value={input.gutterWidth}
          unit={input.gutterWidthUnit}
          onValue={(gutterWidth) => set({ gutterWidth })}
          onUnit={(gutterWidthUnit) => set({ gutterWidthUnit })}
        />
        <DimField
          id="curb-ch"
          label="Curb Height"
          value={input.curbHeight}
          unit={input.curbHeightUnit}
          onValue={(curbHeight) => set({ curbHeight })}
          onUnit={(curbHeightUnit) => set({ curbHeightUnit })}
        />
        <DimField
          id="curb-ft"
          label="Flag Thickness"
          value={input.flagThickness}
          unit={input.flagThicknessUnit}
          onValue={(flagThickness) => set({ flagThickness })}
          onUnit={(flagThicknessUnit) => set({ flagThicknessUnit })}
        />
        <DimField
          id="curb-l"
          label="Length"
          value={input.length}
          unit={input.lengthUnit}
          onValue={(length) => set({ length })}
          onUnit={(lengthUnit) => set({ lengthUnit })}
        />
        <div>
          <label className={labelClass} htmlFor="curb-q">
            Quantity
          </label>
          <input
            id="curb-q"
            className={inputClass}
            inputMode="numeric"
            value={input.quantity}
            onChange={(e) => set({ quantity: e.target.value })}
          />
        </div>
      </div>
      <OptionalExtras
        prefix="curb"
        densityKgM3={input.densityKgM3}
        bagYieldM3={input.bagYieldM3}
        onDensity={(densityKgM3) => set({ densityKgM3 })}
        onBagYield={(bagYieldM3) => set({ bagYieldM3 })}
      />
      <Actions
        onCalculate={onCalculate}
        onClear={onClear}
        formError={errors.form}
      />
      {result ? <ResultsCard result={result} /> : null}
    </ModuleShell>
  );
}

/* ——— Module 5: Stairs ——— */

export function StairsModule({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: {
  input: StairsInput;
  errors: FieldErrors;
  result: ConcreteVolumeResult | null;
  onChange: (next: StairsInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const set = (patch: Partial<StairsInput>) => onChange({ ...input, ...patch });
  return (
    <ModuleShell title="Stairs" diagram={<StairsDiagram className="h-auto w-full" />}>
      <div className="grid gap-3 sm:grid-cols-2">
        <DimField
          id="stair-run"
          label="Run"
          value={input.run}
          unit={input.runUnit}
          onValue={(run) => set({ run })}
          onUnit={(runUnit) => set({ runUnit })}
        />
        <DimField
          id="stair-rise"
          label="Rise"
          value={input.rise}
          unit={input.riseUnit}
          onValue={(rise) => set({ rise })}
          onUnit={(riseUnit) => set({ riseUnit })}
        />
        <DimField
          id="stair-w"
          label="Width"
          value={input.width}
          unit={input.widthUnit}
          onValue={(width) => set({ width })}
          onUnit={(widthUnit) => set({ widthUnit })}
        />
        <DimField
          id="stair-pd"
          label="Platform Depth"
          value={input.platformDepth}
          unit={input.platformDepthUnit}
          onValue={(platformDepth) => set({ platformDepth })}
          onUnit={(platformDepthUnit) => set({ platformDepthUnit })}
        />
        <div>
          <label className={labelClass} htmlFor="stair-n">
            Number of Risers
          </label>
          <input
            id="stair-n"
            className={inputClass}
            inputMode="numeric"
            value={input.risers}
            onChange={(e) => set({ risers: e.target.value })}
          />
        </div>
      </div>
      <OptionalExtras
        prefix="stair"
        densityKgM3={input.densityKgM3}
        bagYieldM3={input.bagYieldM3}
        onDensity={(densityKgM3) => set({ densityKgM3 })}
        onBagYield={(bagYieldM3) => set({ bagYieldM3 })}
      />
      <Actions
        onCalculate={onCalculate}
        onClear={onClear}
        formError={errors.form}
      />
      {result ? <ResultsCard result={result} /> : null}
    </ModuleShell>
  );
}
