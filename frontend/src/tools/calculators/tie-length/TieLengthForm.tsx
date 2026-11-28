'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertLength } from './calculation';
import { TIE_CATEGORY_CHART, TIE_LENGTH_CHART } from './chart-data';
import { TieLengthDiagram } from './TieLengthDiagram';
import {
  COLLAR_LABELS,
  COLLARS,
  KNOT_LABELS,
  KNOTS,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  TIP_LABELS,
  TIPS,
  type CollarSize,
  type LengthUnit,
  type TieKnot,
  type TieLengthFieldErrors,
  type TieLengthInput,
  type TieLengthResult,
  type TipPosition,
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

interface TieLengthFormProps {
  input: TieLengthInput;
  errors: TieLengthFieldErrors;
  result: TieLengthResult | null;
  onChange: (next: TieLengthInput) => void;
  sectionOpen: {
    advanced: boolean;
    chart: boolean;
  };
  onSectionToggle: (key: 'advanced' | 'chart') => void;
}

export function TieLengthForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: TieLengthFormProps) {
  const set = (patch: Partial<TieLengthInput>) =>
    onChange({ ...input, ...patch });
  const u = input.unit;

  const switchUnit = (next: LengthUnit) => {
    if (next === input.unit) return;
    if (input.unit === 'ft' || next === 'ft') {
      // Feet mode uses separate inches field — reset conversion simply
      set({ unit: next });
      return;
    }
    const raw = input.height.trim();
    const n = Number(raw.replace(/,/g, ''));
    if (raw && Number.isFinite(n)) {
      set({
        unit: next,
        height: String(Number(convertLength(n, input.unit, next).toFixed(4))),
      });
    } else {
      set({ unit: next });
    }
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Recommendations are approximate starting bands. Torso length, fabric,
        and knot construction change the real tip position — always fit-check at
        the belt buckle after tying.
      </p>

      <div className="grid gap-4 sm:grid-cols-[1fr_min(100%,240px)]">
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="tl-h">
              Your height
              <InfoTooltip text="Standing height without shoes. Used for a quick retail band — not a precise formula." />
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.height}>
                <input
                  id="tl-h"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.height}
                  onChange={(e) => set({ height: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">
                  {u === 'ft' ? 'ft' : u}
                </span>
              </FieldShell>
              {u === 'ft' ? (
                <FieldShell error={errors.heightInches}>
                  <input
                    aria-label="Height inches"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.heightInches}
                    onChange={(e) => set({ heightInches: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">in</span>
                </FieldShell>
              ) : null}
              <select
                className={`${selectClass} max-w-[88px]`}
                value={input.unit}
                onChange={(e) => switchUnit(e.target.value as LengthUnit)}
                aria-label="Height unit"
              >
                {LENGTH_UNITS.map((unit) => (
                  <option key={unit} value={unit}>
                    {LENGTH_UNIT_LABELS[unit]}
                  </option>
                ))}
              </select>
            </div>
            {errors.height ? (
              <p className="mt-1 text-xs text-rose-600">{errors.height}</p>
            ) : null}
            {errors.heightInches ? (
              <p className="mt-1 text-xs text-rose-600">{errors.heightInches}</p>
            ) : null}
          </div>

          <fieldset>
            <legend className={labelClass}>
              Collar size
              <InfoTooltip text="Approximate neck categories — not universal shirt standards. Use custom for an exact circumference." />
            </legend>
            <div className="flex flex-col gap-2">
              {COLLARS.map((c: CollarSize) => (
                <label
                  key={c}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                    input.collarSize === c
                      ? 'border-primary bg-primary/5 text-accent'
                      : 'border-border bg-white text-muted-foreground'
                  }`}
                >
                  <input
                    type="radio"
                    name="tl-collar"
                    checked={input.collarSize === c}
                    onChange={() => set({ collarSize: c })}
                    className="accent-primary"
                  />
                  {COLLAR_LABELS[c]}
                </label>
              ))}
            </div>
          </fieldset>

          {input.collarSize === 'custom' ? (
            <div>
              <label className={labelClass} htmlFor="tl-neck">
                Neck circumference
              </label>
              <div className="flex gap-2">
                <FieldShell error={errors.customNeck}>
                  <input
                    id="tl-neck"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.customNeck}
                    onChange={(e) => set({ customNeck: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">
                    {input.neckUnit}
                  </span>
                </FieldShell>
                <select
                  className={`${selectClass} max-w-[88px]`}
                  value={input.neckUnit}
                  onChange={(e) =>
                    set({ neckUnit: e.target.value as LengthUnit })
                  }
                  aria-label="Neck unit"
                >
                  {(['cm', 'in', 'mm'] as LengthUnit[]).map((unit) => (
                    <option key={unit} value={unit}>
                      {LENGTH_UNIT_LABELS[unit]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.customNeck ? (
                <p className="mt-1 text-xs text-rose-600">{errors.customNeck}</p>
              ) : null}
            </div>
          ) : null}

          <fieldset>
            <legend className={labelClass}>Tie knot</legend>
            <div className="flex flex-col gap-2">
              {KNOTS.map((k: TieKnot) => (
                <label
                  key={k}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                    input.knot === k
                      ? 'border-primary bg-primary/5 text-accent'
                      : 'border-border bg-white text-muted-foreground'
                  }`}
                >
                  <input
                    type="radio"
                    name="tl-knot"
                    checked={input.knot === k}
                    onChange={() => set({ knot: k })}
                    className="accent-primary"
                  />
                  {KNOT_LABELS[k]}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <TieLengthDiagram knot={input.knot} tipPosition={input.tipPosition} />
      </div>

      <fieldset>
        <legend className={labelClass}>Desired tip position</legend>
        <div className="flex flex-col gap-2">
          {TIPS.map((t: TipPosition) => (
            <label
              key={t}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.tipPosition === t
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="tl-tip"
                checked={input.tipPosition === t}
                onChange={() => set({ tipPosition: t })}
                className="accent-primary"
              />
              {TIP_LABELS[t]}
            </label>
          ))}
        </div>
      </fieldset>

      {input.tipPosition === 'custom' ? (
        <div>
          <label className={labelClass} htmlFor="tl-off">
            Tip offset from waistband
            <InfoTooltip text="Positive = tip lower (more front length). Negative = tip higher." />
          </label>
          <FieldShell error={errors.tipOffset}>
            <input
              id="tl-off"
              className={inputClass}
              inputMode="decimal"
              value={input.tipOffset}
              onChange={(e) => set({ tipOffset: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">
              {input.torsoUnit}
            </span>
          </FieldShell>
          {errors.tipOffset ? (
            <p className="mt-1 text-xs text-rose-600">{errors.tipOffset}</p>
          ) : null}
        </div>
      ) : null}

      <Section
        title="Improve my fit recommendation"
        open={sectionOpen.advanced}
        onToggle={() => onSectionToggle('advanced')}
      >
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="accent-primary"
            checked={input.showAdvanced}
            onChange={(e) => set({ showAdvanced: e.target.checked })}
          />
          Use collar-to-waistband measurement
        </label>
        {input.showAdvanced ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="tl-torso">
                Collar-to-waistband distance
                <InfoTooltip text="From collar button down the front to the top of the belt/waistband." />
              </label>
              <div className="flex gap-2">
                <FieldShell error={errors.collarToWaist}>
                  <input
                    id="tl-torso"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.collarToWaist}
                    onChange={(e) => set({ collarToWaist: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">
                    {input.torsoUnit}
                  </span>
                </FieldShell>
                <select
                  className={`${selectClass} max-w-[88px]`}
                  value={input.torsoUnit}
                  onChange={(e) =>
                    set({ torsoUnit: e.target.value as LengthUnit })
                  }
                  aria-label="Torso unit"
                >
                  {(['cm', 'in', 'mm'] as LengthUnit[]).map((unit) => (
                    <option key={unit} value={unit}>
                      {LENGTH_UNIT_LABELS[unit]}
                    </option>
                  ))}
                </select>
              </div>
              {errors.collarToWaist ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.collarToWaist}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="tl-w">
                Tie width (optional)
              </label>
              <FieldShell error={errors.tieWidth}>
                <input
                  id="tl-w"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.tieWidth}
                  onChange={(e) => set({ tieWidth: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">
                  {input.torsoUnit}
                </span>
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="tl-fab">
                Fabric thickness
              </label>
              <select
                id="tl-fab"
                className={selectClass}
                value={input.fabricThickness}
                onChange={(e) =>
                  set({
                    fabricThickness: e.target.value as TieLengthInput['fabricThickness'],
                  })
                }
              >
                <option value="thin">Thin</option>
                <option value="medium">Medium</option>
                <option value="thick">Thick</option>
              </select>
            </div>
          </div>
        ) : null}
      </Section>

      <Section
        title="Necktie length size chart"
        open={sectionOpen.chart}
        onToggle={() => onSectionToggle('chart')}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-accent">
                <th className="py-1.5 pr-2">Height band</th>
                <th className="py-1.5 pr-2">Starting length</th>
                <th className="py-1.5">Note</th>
              </tr>
            </thead>
            <tbody>
              {TIE_LENGTH_CHART.map((row) => {
                const active =
                  result != null &&
                  result.heightMm >= row.heightMinMm &&
                  result.heightMm < row.heightMaxMm;
                return (
                  <tr
                    key={row.heightLabel}
                    className={`border-b border-border/50 ${
                      active ? 'bg-primary/10 font-semibold' : ''
                    }`}
                  >
                    <td className="py-1 pr-2">{row.heightLabel}</td>
                    <td className="py-1 pr-2 tabular-nums">
                      {row.lengthLabelCm} ({row.lengthLabelIn})
                    </td>
                    <td className="py-1 text-muted-foreground">{row.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs font-medium text-accent">Retail categories</p>
        <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">
          {TIE_CATEGORY_CHART.map((c) => (
            <li key={c.category}>
              {c.label}: {c.cm} · {c.inches}
            </li>
          ))}
        </ul>
      </Section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </form>
  );
}
