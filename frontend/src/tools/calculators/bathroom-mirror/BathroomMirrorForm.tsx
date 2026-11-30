'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertLength } from './calculation';
import {
  DOUBLE_SHAPE_LABELS,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  MIRROR_TYPE_LABELS,
  type BathroomMirrorFieldErrors,
  type BathroomMirrorInput,
  type BathroomMirrorResult,
  type DoubleMirrorShape,
  type LengthUnit,
  type MirrorType,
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

interface BathroomMirrorFormProps {
  input: BathroomMirrorInput;
  errors: BathroomMirrorFieldErrors;
  result: BathroomMirrorResult | null;
  onChange: (next: BathroomMirrorInput) => void;
}

export function BathroomMirrorForm({
  input,
  errors,
  result: _result,
  onChange,
}: BathroomMirrorFormProps) {
  void _result;
  const set = (patch: Partial<BathroomMirrorInput>) =>
    onChange({ ...input, ...patch });

  const switchUnit = (next: LengthUnit) => {
    if (next === input.unit) return;
    const keys = [
      'vanityWidth',
      'vanityHeight',
      'ceilingHeight',
      'sideMargin',
      'vanityGap',
      'ceilingClearance',
      'doubleMirrorGap',
      'minMirrorWidth',
      'maxMirrorWidth',
      'manualWidth',
      'manualHeight',
      'manualDiameter',
    ] as const;
    const patch: Partial<BathroomMirrorInput> = { unit: next };
    for (const key of keys) {
      const raw = input[key];
      if (!raw.trim()) continue;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) continue;
      patch[key] = String(
        Number(convertLength(n, input.unit, next).toPrecision(8)),
      );
    }
    set(patch);
  };

  return (
    <div className="space-y-4">
      <fieldset>
        <legend className={labelClass}>Mirror type</legend>
        <div className="flex flex-col gap-2">
          {(Object.keys(MIRROR_TYPE_LABELS) as MirrorType[]).map((t) => (
            <label
              key={t}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.mirrorType === t
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="bm-type"
                checked={input.mirrorType === t}
                onChange={() => set({ mirrorType: t })}
                className="accent-primary"
              />
              {MIRROR_TYPE_LABELS[t]}
            </label>
          ))}
        </div>
      </fieldset>

      {input.mirrorType === 'double' ? (
        <fieldset>
          <legend className={labelClass}>Double mirror shape</legend>
          <div className="flex flex-col gap-2">
            {(Object.keys(DOUBLE_SHAPE_LABELS) as DoubleMirrorShape[]).map(
              (s) => (
                <label
                  key={s}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                    input.doubleMirrorShape === s
                      ? 'border-primary bg-primary/5 text-accent'
                      : 'border-border text-muted-foreground'
                  }`}
                >
                  <input
                    type="radio"
                    name="bm-double-shape"
                    checked={input.doubleMirrorShape === s}
                    onChange={() => set({ doubleMirrorShape: s })}
                    className="accent-primary"
                  />
                  {DOUBLE_SHAPE_LABELS[s]}
                </label>
              ),
            )}
          </div>
        </fieldset>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="bm-unit">
          Measurement unit
        </label>
        <select
          id="bm-unit"
          className={selectClass}
          value={input.unit}
          onChange={(e) => switchUnit(e.target.value as LengthUnit)}
        >
          {LENGTH_UNITS.map((u) => (
            <option key={u} value={u}>
              {LENGTH_UNIT_LABELS[u]}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="bm-vw">
            Width of vanity
          </label>
          <FieldShell error={errors.vanityWidth}>
            <input
              id="bm-vw"
              className={inputClass}
              inputMode="decimal"
              value={input.vanityWidth}
              onChange={(e) => set({ vanityWidth: e.target.value })}
            />
          </FieldShell>
          {errors.vanityWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.vanityWidth}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="bm-vh">
            Height of vanity
          </label>
          <FieldShell error={errors.vanityHeight}>
            <input
              id="bm-vh"
              className={inputClass}
              inputMode="decimal"
              value={input.vanityHeight}
              onChange={(e) => set({ vanityHeight: e.target.value })}
            />
          </FieldShell>
          {errors.vanityHeight ? (
            <p className="mt-1 text-xs text-rose-600">{errors.vanityHeight}</p>
          ) : null}
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="bm-ch">
            Height of ceiling
          </label>
          <FieldShell error={errors.ceilingHeight}>
            <input
              id="bm-ch"
              className={inputClass}
              inputMode="decimal"
              value={input.ceilingHeight}
              onChange={(e) => set({ ceilingHeight: e.target.value })}
            />
          </FieldShell>
          {errors.ceilingHeight ? (
            <p className="mt-1 text-xs text-rose-600">{errors.ceilingHeight}</p>
          ) : null}
        </div>
      </div>

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showAdvanced: !input.showAdvanced })}
        >
          {input.showAdvanced ? 'Hide' : 'Show'} advanced settings
        </button>
      </div>

      {input.showAdvanced ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="bm-margin">
                Side margin (each)
                <InfoTooltip content="Wm = Wv − 2M. Default 2 in per side is an illustrative guideline." />
              </label>
              <FieldShell error={errors.sideMargin}>
                <input
                  id="bm-margin"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.sideMargin}
                  onChange={(e) => set({ sideMargin: e.target.value })}
                />
              </FieldShell>
              {errors.sideMargin ? (
                <p className="mt-1 text-xs text-rose-600">{errors.sideMargin}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="bm-gap">
                Gap above vanity
              </label>
              <FieldShell error={errors.vanityGap}>
                <input
                  id="bm-gap"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.vanityGap}
                  onChange={(e) => set({ vanityGap: e.target.value })}
                />
              </FieldShell>
              {errors.vanityGap ? (
                <p className="mt-1 text-xs text-rose-600">{errors.vanityGap}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="bm-clear">
                Desired ceiling clearance
              </label>
              <FieldShell error={errors.ceilingClearance}>
                <input
                  id="bm-clear"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.ceilingClearance}
                  onChange={(e) => set({ ceilingClearance: e.target.value })}
                />
              </FieldShell>
              {errors.ceilingClearance ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.ceilingClearance}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="bm-ratio">
                Preferred height ÷ width
              </label>
              <FieldShell error={errors.preferredAspectRatio}>
                <input
                  id="bm-ratio"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.preferredAspectRatio}
                  onChange={(e) =>
                    set({ preferredAspectRatio: e.target.value })
                  }
                />
              </FieldShell>
              {errors.preferredAspectRatio ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.preferredAspectRatio}
                </p>
              ) : null}
            </div>
            {input.mirrorType === 'double' ? (
              <div>
                <label className={labelClass} htmlFor="bm-dgap">
                  Gap between mirrors
                </label>
                <FieldShell error={errors.doubleMirrorGap}>
                  <input
                    id="bm-dgap"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.doubleMirrorGap}
                    onChange={(e) => set({ doubleMirrorGap: e.target.value })}
                  />
                </FieldShell>
                {errors.doubleMirrorGap ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.doubleMirrorGap}
                  </p>
                ) : null}
              </div>
            ) : null}
            <div>
              <label className={labelClass} htmlFor="bm-minw">
                Min mirror width (optional)
              </label>
              <FieldShell error={errors.minMirrorWidth}>
                <input
                  id="bm-minw"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.minMirrorWidth}
                  onChange={(e) => set({ minMirrorWidth: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="bm-maxw">
                Max mirror width (optional)
              </label>
              <FieldShell error={errors.maxMirrorWidth}>
                <input
                  id="bm-maxw"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.maxMirrorWidth}
                  onChange={(e) => set({ maxMirrorWidth: e.target.value })}
                />
              </FieldShell>
              {errors.maxMirrorWidth ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.maxMirrorWidth}
                </p>
              ) : null}
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="bm-sinks">
                Sink center fractions (optional)
                <InfoTooltip content="Comma-separated positions as fraction of vanity width (0–1). Double needs two values." />
              </label>
              <FieldShell error={errors.sinkCenters}>
                <input
                  id="bm-sinks"
                  className={inputClass}
                  placeholder="e.g. 0.25, 0.75"
                  value={input.sinkCenters}
                  onChange={(e) => set({ sinkCenters: e.target.value })}
                />
              </FieldShell>
              {errors.sinkCenters ? (
                <p className="mt-1 text-xs text-rose-600">{errors.sinkCenters}</p>
              ) : null}
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.useManual}
              onChange={(e) => set({ useManual: e.target.checked })}
              className="accent-primary"
            />
            Override with manual mirror dimensions
          </label>
          {input.useManual ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {input.mirrorType === 'circular' ||
              (input.mirrorType === 'double' &&
                input.doubleMirrorShape === 'circular') ? (
                <div>
                  <label className={labelClass} htmlFor="bm-md">
                    Manual diameter
                  </label>
                  <FieldShell error={errors.manualDiameter}>
                    <input
                      id="bm-md"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.manualDiameter}
                      onChange={(e) =>
                        set({ manualDiameter: e.target.value })
                      }
                    />
                  </FieldShell>
                  {errors.manualDiameter ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.manualDiameter}
                    </p>
                  ) : null}
                </div>
              ) : (
                <>
                  <div>
                    <label className={labelClass} htmlFor="bm-mw">
                      Manual width
                    </label>
                    <FieldShell error={errors.manualWidth}>
                      <input
                        id="bm-mw"
                        className={inputClass}
                        inputMode="decimal"
                        value={input.manualWidth}
                        onChange={(e) => set({ manualWidth: e.target.value })}
                      />
                    </FieldShell>
                    {errors.manualWidth ? (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.manualWidth}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="bm-mh">
                      Manual height
                    </label>
                    <FieldShell error={errors.manualHeight}>
                      <input
                        id="bm-mh"
                        className={inputClass}
                        inputMode="decimal"
                        value={input.manualHeight}
                        onChange={(e) => set({ manualHeight: e.target.value })}
                      />
                    </FieldShell>
                    {errors.manualHeight ? (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.manualHeight}
                      </p>
                    ) : null}
                  </div>
                </>
              )}
            </div>
          ) : null}
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
      <p className="text-xs text-muted-foreground">
        Recommendations are design guidelines, not building or electrical code.
      </p>
    </div>
  );
}
