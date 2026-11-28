'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertLength, formatMeasurement, fmt } from './calculation';
import { FRAME_SIZE_CHART } from './chart-data';
import { SunglassesDiagram } from './SunglassesDiagram';
import {
  FACE_SHAPE_LABELS,
  FACE_SHAPES,
  LENGTH_UNITS,
  MODE_LABELS,
  UNIT_LABELS,
  type FaceShape,
  type LengthUnit,
  type MeasurementMode,
  type SunglassesFieldErrors,
  type SunglassesInput,
  type SunglassesResult,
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
        <div className="space-y-3 border-t border-border px-3 py-3">{children}</div>
      ) : null}
    </div>
  );
}

interface SunglassesFormProps {
  input: SunglassesInput;
  errors: SunglassesFieldErrors;
  result: SunglassesResult | null;
  onChange: (next: SunglassesInput) => void;
  sectionOpen: {
    measures: boolean;
    shape: boolean;
    advanced: boolean;
    chart: boolean;
  };
  onSectionToggle: (
    key: 'measures' | 'shape' | 'advanced' | 'chart',
  ) => void;
}

export function SunglassesForm({
  input,
  errors,
  result,
  onChange,
  sectionOpen,
  onSectionToggle,
}: SunglassesFormProps) {
  const set = (patch: Partial<SunglassesInput>) =>
    onChange({ ...input, ...patch });
  const u = input.unit;

  const switchUnit = (next: LengthUnit) => {
    if (next === input.unit) return;
    const fields: (keyof SunglassesInput)[] = [
      'faceWidth',
      'faceLength',
      'templeToTemple',
      'lensWidth',
      'bridgeWidth',
      'templeLength',
      'lensHeight',
      'actualFrameWidth',
      'additionalFrameWidth',
    ];
    const patch: Partial<SunglassesInput> = { unit: next };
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

  const lensLabel = result?.lensWidthMm
    ? formatMeasurement(result.lensWidthMm, 'mm')
    : '—';
  const bridgeLabel = result?.bridgeWidthMm
    ? formatMeasurement(result.bridgeWidthMm, 'mm')
    : '—';
  const templeLabel = result?.templeLengthMm
    ? formatMeasurement(result.templeLengthMm, 'mm')
    : '—';
  const marking =
    result?.lensWidthMm != null && result.bridgeWidthMm != null
      ? `${fmt(result.lensWidthMm, 0)} □ ${fmt(result.bridgeWidthMm, 0)}${
          result.templeLengthMm != null
            ? ` ${fmt(result.templeLengthMm, 0)}`
            : ''
        }`
      : '52 □ 18 140';

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        N = 2L + B is the nominal lens+bridge sum — not always overall frame
        width. Fit guidance is approximate.
      </p>

      <fieldset>
        <legend className={labelClass}>Measurement method</legend>
        <div className="flex flex-col gap-2">
          {(['face', 'frame'] as MeasurementMode[]).map((m) => (
            <label
              key={m}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.mode === m
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border bg-white text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="sg-mode"
                checked={input.mode === m}
                onChange={() => set({ mode: m })}
                className="accent-primary"
              />
              {MODE_LABELS[m]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-2">
        <label className="text-[13px] font-medium text-accent" htmlFor="sg-unit">
          Units
        </label>
        <select
          id="sg-unit"
          className={`${selectClass} max-w-[120px]`}
          value={input.unit}
          onChange={(e) => switchUnit(e.target.value as LengthUnit)}
        >
          {LENGTH_UNITS.map((unit) => (
            <option key={unit} value={unit}>
              {UNIT_LABELS[unit]}
            </option>
          ))}
        </select>
      </div>

      <Section
        title={input.mode === 'face' ? 'Face measurements' : 'Frame measurements'}
        open={sectionOpen.measures}
        onToggle={() => onSectionToggle('measures')}
      >
        {input.mode === 'face' ? (
          <>
            <div>
              <label className={labelClass} htmlFor="sg-fw">
                Face width
                <InfoTooltip text="Approximate cheekbone-to-cheekbone width across the front of the face." />
              </label>
              <FieldShell error={errors.faceWidth}>
                <input
                  id="sg-fw"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.faceWidth}
                  onChange={(e) => set({ faceWidth: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">{u}</span>
              </FieldShell>
              {errors.faceWidth ? (
                <p className="mt-1 text-xs text-rose-600">{errors.faceWidth}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="sg-fl">
                Face length (optional)
              </label>
              <FieldShell error={errors.faceLength}>
                <input
                  id="sg-fl"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.faceLength}
                  onChange={(e) => set({ faceLength: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">{u}</span>
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="sg-tt">
                Temple-to-temple
                <InfoTooltip text="Width across the head at the temples — may differ from cheekbone face width." />
              </label>
              <FieldShell error={errors.templeToTemple}>
                <input
                  id="sg-tt"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.templeToTemple}
                  onChange={(e) => set({ templeToTemple: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">{u}</span>
              </FieldShell>
            </div>
            <p className="text-xs text-muted-foreground">
              Optional: add known lens/bridge below in Advanced to compute N =
              2L+B.
            </p>
          </>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="sg-lw">
                  Lens width
                </label>
                <FieldShell error={errors.lensWidth}>
                  <input
                    id="sg-lw"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.lensWidth}
                    onChange={(e) => set({ lensWidth: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">{u}</span>
                </FieldShell>
                {errors.lensWidth ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.lensWidth}</p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="sg-bw">
                  Bridge width
                </label>
                <FieldShell error={errors.bridgeWidth}>
                  <input
                    id="sg-bw"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.bridgeWidth}
                    onChange={(e) => set({ bridgeWidth: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">{u}</span>
                </FieldShell>
                {errors.bridgeWidth ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.bridgeWidth}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="sg-tl">
                  Temple length
                </label>
                <FieldShell error={errors.templeLength}>
                  <input
                    id="sg-tl"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.templeLength}
                    onChange={(e) => set({ templeLength: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">{u}</span>
                </FieldShell>
              </div>
              <div>
                <label className={labelClass} htmlFor="sg-af">
                  Overall frame width
                  <InfoTooltip text="Measured outer hinge-to-hinge or manufacturer overall width — preferred for fit comparison." />
                </label>
                <FieldShell error={errors.actualFrameWidth}>
                  <input
                    id="sg-af"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.actualFrameWidth}
                    onChange={(e) => set({ actualFrameWidth: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">{u}</span>
                </FieldShell>
              </div>
              <div>
                <label className={labelClass} htmlFor="sg-lh">
                  Lens height (optional)
                </label>
                <FieldShell error={errors.lensHeight}>
                  <input
                    id="sg-lh"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.lensHeight}
                    onChange={(e) => set({ lensHeight: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">{u}</span>
                </FieldShell>
              </div>
              <div>
                <label className={labelClass} htmlFor="sg-face-ref">
                  Face width (for fit compare)
                </label>
                <FieldShell error={errors.faceWidth}>
                  <input
                    id="sg-face-ref"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.faceWidth}
                    onChange={(e) => set({ faceWidth: e.target.value })}
                  />
                  <span className="pr-3 text-xs text-muted-foreground">{u}</span>
                </FieldShell>
              </div>
            </div>
          </>
        )}
      </Section>

      <Section
        title="Advanced"
        open={sectionOpen.advanced}
        onToggle={() => onSectionToggle('advanced')}
      >
        {input.mode === 'face' ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="sg-lw2">
                Lens width
              </label>
              <FieldShell error={errors.lensWidth}>
                <input
                  id="sg-lw2"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.lensWidth}
                  onChange={(e) => set({ lensWidth: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">{u}</span>
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="sg-bw2">
                Bridge width
              </label>
              <FieldShell error={errors.bridgeWidth}>
                <input
                  id="sg-bw2"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.bridgeWidth}
                  onChange={(e) => set({ bridgeWidth: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">{u}</span>
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="sg-af2">
                Overall frame width
              </label>
              <FieldShell error={errors.actualFrameWidth}>
                <input
                  id="sg-af2"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.actualFrameWidth}
                  onChange={(e) => set({ actualFrameWidth: e.target.value })}
                />
                <span className="pr-3 text-xs text-muted-foreground">{u}</span>
              </FieldShell>
            </div>
          </div>
        ) : null}
        <div>
          <label className={labelClass} htmlFor="sg-e">
            Additional frame width (E)
            <InfoTooltip text="Optional endpiece/rim allowance so F = 2L + B + E. Leave 0 if unknown — do not invent E." />
          </label>
          <FieldShell error={errors.additionalFrameWidth}>
            <input
              id="sg-e"
              className={inputClass}
              inputMode="decimal"
              value={input.additionalFrameWidth}
              onChange={(e) => set({ additionalFrameWidth: e.target.value })}
            />
            <span className="pr-3 text-xs text-muted-foreground">{u}</span>
          </FieldShell>
        </div>
      </Section>

      <Section
        title="Face shape (optional)"
        open={sectionOpen.shape}
        onToggle={() => onSectionToggle('shape')}
      >
        <select
          className={selectClass}
          value={input.faceShape}
          onChange={(e) =>
            set({ faceShape: e.target.value as FaceShape | '' })
          }
          aria-label="Face shape"
        >
          <option value="">No face-shape tip</option>
          {FACE_SHAPES.map((s) => (
            <option key={s} value={s}>
              {FACE_SHAPE_LABELS[s]}
            </option>
          ))}
        </select>
      </Section>

      <SunglassesDiagram
        mode={input.mode}
        faceShape={input.faceShape}
        lensLabel={lensLabel}
        bridgeLabel={bridgeLabel}
        templeLabel={templeLabel}
        frameMarking={marking}
      />

      <Section
        title="Size reference chart"
        open={sectionOpen.chart}
        onToggle={() => onSectionToggle('chart')}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border text-accent">
                <th className="py-1.5 pr-2">Size</th>
                <th className="py-1.5 pr-2">Frame width</th>
                <th className="py-1.5 pr-2">Lens</th>
                <th className="py-1.5">Fit</th>
              </tr>
            </thead>
            <tbody>
              {FRAME_SIZE_CHART.map((row) => {
                const active = result?.recommendedSize === row.size;
                return (
                  <tr
                    key={row.size}
                    className={`border-b border-border/50 ${
                      active ? 'bg-primary/10 font-semibold' : ''
                    }`}
                  >
                    <td className="py-1 pr-2">{row.size}</td>
                    <td className="py-1 pr-2 tabular-nums">
                      {row.frameWidthMinMm}–{row.frameWidthMaxMm} mm
                    </td>
                    <td className="py-1 pr-2 tabular-nums">
                      {row.lensWidthMinMm}–{row.lensWidthMaxMm} mm
                    </td>
                    <td className="py-1">{row.label}</td>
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
