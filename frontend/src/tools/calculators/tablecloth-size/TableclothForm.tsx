'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertLength, formatMeasurement, fmt } from './calculation';
import { TABLECLOTH_SIZE_CHART } from './chart-data';
import { TableclothDiagram } from './TableclothDiagram';
import {
  DROP_PRESETS_MM,
  DROP_STYLE_LABELS,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  SHAPE_LABELS,
  SHAPES,
  type DropStyle,
  type LengthUnit,
  type TableShape,
  type TableclothFieldErrors,
  type TableclothInput,
  type TableclothResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

interface TableclothFormProps {
  input: TableclothInput;
  errors: TableclothFieldErrors;
  result: TableclothResult | null;
  onChange: (next: TableclothInput) => void;
  sectionOpen: {
    measures: boolean;
    fabric: boolean;
    chart: boolean;
  };
  onSectionToggle: (key: 'measures' | 'fabric' | 'chart') => void;
}

function formatSizeLabel(result: TableclothResult, unit: LengthUnit): string {
  if (result.finishedDiameterMm != null) {
    return `${formatMeasurement(result.finishedDiameterMm, unit)} diameter`;
  }
  if (result.finishedLengthMm != null && result.finishedWidthMm != null) {
    const a = formatMeasurement(result.finishedLengthMm, unit);
    const b = formatMeasurement(result.finishedWidthMm, unit);
    return result.shape === 'oval' ? `${a} × ${b} oval` : `${a} × ${b}`;
  }
  return '—';
}

export function TableclothForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: TableclothFormProps) {
  const set = (patch: Partial<TableclothInput>) =>
    onChange({ ...input, ...patch });
  const u = input.unit;
  const needLw =
    input.shape === 'rectangle' ||
    input.shape === 'oval' ||
    input.shape === 'square';
  const needW = input.shape === 'rectangle' || input.shape === 'oval';
  const needD = input.shape === 'round';
  const needHeight = input.dropStyle === 'floor-length';

  const switchUnit = (next: LengthUnit) => {
    if (next === input.unit) return;
    const fields: (keyof TableclothInput)[] = [
      'length',
      'width',
      'diameter',
      'height',
      'customDrop',
      'floorClearance',
      'hemAllowance',
      'fabricWidth',
    ];
    const patch: Partial<TableclothInput> = { unit: next };
    for (const key of fields) {
      const raw = String(input[key] ?? '').trim();
      if (!raw) continue;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) continue;
      patch[key] = String(
        Number(convertLength(n, input.unit, next).toFixed(4)),
      ) as never;
    }
    set(patch);
  };

  const sizeHint = result ? formatSizeLabel(result, u) : undefined;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Finished cloth size = table dimension + 2 × drop on each side. Drop
        presets are Omega guidance examples, not universal standards.
      </p>

      <div className="grid gap-4 sm:grid-cols-[1fr_min(100%,240px)]">
        <div className="space-y-3">
          <fieldset>
            <legend className={labelClass}>Table shape</legend>
            <div className="flex flex-col gap-2">
              {SHAPES.map((s: TableShape) => (
                <label
                  key={s}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                    input.shape === s
                      ? 'border-primary bg-primary/5 text-accent'
                      : 'border-border bg-white text-muted-foreground'
                  }`}
                >
                  <input
                    type="radio"
                    name="tc-shape"
                    checked={input.shape === s}
                    onChange={() => set({ shape: s })}
                    className="accent-primary"
                  />
                  {SHAPE_LABELS[s]}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className={labelClass}>
              Tablecloth drop
              <InfoTooltip text="Distance the cloth hangs below the tabletop edge on each side." />
            </legend>
            <div className="flex flex-col gap-2">
              {(
                [
                  'short',
                  'standard',
                  'formal',
                  'floor-length',
                  'custom',
                ] as DropStyle[]
              ).map((d) => (
                <label
                  key={d}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                    input.dropStyle === d
                      ? 'border-primary bg-primary/5 text-accent'
                      : 'border-border bg-white text-muted-foreground'
                  }`}
                >
                  <input
                    type="radio"
                    name="tc-drop"
                    checked={input.dropStyle === d}
                    onChange={() => set({ dropStyle: d })}
                    className="accent-primary"
                  />
                  {DROP_STYLE_LABELS[d]}
                  {d === 'short' || d === 'standard' || d === 'formal'
                    ? ` (${fmt(DROP_PRESETS_MM[d] / 25.4, 0)} in)`
                    : ''}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <TableclothDiagram
          shape={input.shape}
          dropStyle={input.dropStyle}
          sizeHint={sizeHint}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="text-[13px] font-medium text-accent" htmlFor="tc-unit">
          Units
        </label>
        <select
          id="tc-unit"
          className={`${selectClass} max-w-[120px]`}
          value={input.unit}
          onChange={(e) => switchUnit(e.target.value as LengthUnit)}
        >
          {LENGTH_UNITS.map((unit) => (
            <option key={unit} value={unit}>
              {LENGTH_UNIT_LABELS[unit]}
            </option>
          ))}
        </select>
      </div>

      <Section
        title="Table measurements"
        open={sectionOpen.measures}
        onToggle={() => onSectionToggle('measures')}
      >
        {needLw ? (
          <div>
            <label className={labelClass} htmlFor="tc-len">
              {input.shape === 'square' ? 'Side length' : 'Table length'}
              {input.shape === 'oval' ? ' (major axis)' : ''}
            </label>
            <FieldShell error={errors.length}>
              <input
                id="tc-len"
                className={inputClass}
                inputMode="decimal"
                value={input.length}
                onChange={(e) => set({ length: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.length ? (
              <p className="mt-1 text-xs text-rose-600">{errors.length}</p>
            ) : null}
          </div>
        ) : null}

        {needW ? (
          <div>
            <label className={labelClass} htmlFor="tc-w">
              Table width
              {input.shape === 'oval' ? ' (minor axis)' : ''}
            </label>
            <FieldShell error={errors.width}>
              <input
                id="tc-w"
                className={inputClass}
                inputMode="decimal"
                value={input.width}
                onChange={(e) => set({ width: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.width ? (
              <p className="mt-1 text-xs text-rose-600">{errors.width}</p>
            ) : null}
          </div>
        ) : null}

        {needD ? (
          <div>
            <label className={labelClass} htmlFor="tc-dia">
              Table diameter
            </label>
            <FieldShell error={errors.diameter}>
              <input
                id="tc-dia"
                className={inputClass}
                inputMode="decimal"
                value={input.diameter}
                onChange={(e) => set({ diameter: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.diameter ? (
              <p className="mt-1 text-xs text-rose-600">{errors.diameter}</p>
            ) : null}
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="tc-h">
            Table height
            {needHeight ? '' : ' (optional)'}
            <InfoTooltip text="Required for floor-length drop: D = height − clearance." />
          </label>
          <FieldShell error={errors.height}>
            <input
              id="tc-h"
              className={inputClass}
              inputMode="decimal"
              value={input.height}
              onChange={(e) => set({ height: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
          {errors.height ? (
            <p className="mt-1 text-xs text-rose-600">{errors.height}</p>
          ) : null}
        </div>

        {input.dropStyle === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="tc-cd">
              Custom drop
            </label>
            <FieldShell error={errors.customDrop}>
              <input
                id="tc-cd"
                className={inputClass}
                inputMode="decimal"
                value={input.customDrop}
                onChange={(e) => set({ customDrop: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.customDrop ? (
              <p className="mt-1 text-xs text-rose-600">{errors.customDrop}</p>
            ) : null}
          </div>
        ) : null}

        {needHeight ? (
          <div>
            <label className={labelClass} htmlFor="tc-fc">
              Floor clearance
              <InfoTooltip text="Gap above the floor. Default 0. Must not exceed table height." />
            </label>
            <FieldShell error={errors.floorClearance}>
              <input
                id="tc-fc"
                className={inputClass}
                inputMode="decimal"
                value={input.floorClearance}
                onChange={(e) => set({ floorClearance: e.target.value })}
              />
              <span className="pr-3 text-xs text-muted-foreground">{u}</span>
            </FieldShell>
            {errors.floorClearance ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.floorClearance}
              </p>
            ) : null}
          </div>
        ) : null}
      </Section>

      <Section
        title="Fabric planning (optional)"
        open={sectionOpen.fabric}
        onToggle={() => onSectionToggle('fabric')}
      >
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="accent-primary"
            checked={input.showFabric}
            onChange={(e) => set({ showFabric: e.target.checked })}
          />
          Calculate cut size and bolt length
        </label>
        {input.showFabric ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="tc-hem">
                Hem allowance per edge
              </label>
              <FieldShell error={errors.hemAllowance}>
                <input
                  id="tc-hem"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.hemAllowance}
                  onChange={(e) => set({ hemAllowance: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">{u}</span>
              </FieldShell>
              {errors.hemAllowance ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.hemAllowance}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="tc-fw">
                Fabric roll width
              </label>
              <FieldShell error={errors.fabricWidth}>
                <input
                  id="tc-fw"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.fabricWidth}
                  onChange={(e) => set({ fabricWidth: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">{u}</span>
              </FieldShell>
              {errors.fabricWidth ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.fabricWidth}
                </p>
              ) : null}
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="tc-sh">
                Shrinkage %
                <InfoTooltip text="Buy length = cut length ÷ (1 − s/100). Cap 50%." />
              </label>
              <FieldShell error={errors.shrinkagePercent}>
                <input
                  id="tc-sh"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.shrinkagePercent}
                  onChange={(e) => set({ shrinkagePercent: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">%</span>
              </FieldShell>
              {errors.shrinkagePercent ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.shrinkagePercent}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </Section>

      <Section
        title="Size reference chart"
        open={sectionOpen.chart}
        onToggle={() => onSectionToggle('chart')}
      >
        <p className="text-xs text-muted-foreground">
          Casual ≈ {fmt(DROP_PRESETS_MM.short / 25.4, 0)} in drop · Formal ≈{' '}
          {fmt(DROP_PRESETS_MM.formal / 25.4, 0)} in drop. Preference varies by
          setting and fabric.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-accent">
                <th className="py-1.5 pr-2">Table</th>
                <th className="py-1.5 pr-2">Casual cloth</th>
                <th className="py-1.5 pr-2">Formal cloth</th>
                <th className="py-1.5">Note</th>
              </tr>
            </thead>
            <tbody>
              {TABLECLOTH_SIZE_CHART.map((row) => {
                const active = result?.shape === row.shape;
                return (
                  <tr
                    key={`${row.shape}-${row.tableLabel}`}
                    className={`border-b border-border/50 ${
                      active ? 'bg-primary/5' : ''
                    }`}
                  >
                    <td className="py-1 pr-2">{row.tableLabel}</td>
                    <td className="py-1 pr-2 tabular-nums">{row.casualLabel}</td>
                    <td className="py-1 pr-2 tabular-nums">{row.formalLabel}</td>
                    <td className="py-1 text-muted-foreground">{row.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
