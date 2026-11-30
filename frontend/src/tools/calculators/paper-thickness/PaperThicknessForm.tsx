'use client';

import type { ReactNode } from 'react';
import {
  CALIPER_UNIT_LABELS,
  EXAMPLE_PRESETS,
  MODE_LABELS,
  PAPER_PRESETS,
  SHEET_UNIT_LABELS,
  STACK_UNIT_LABELS,
  type CalcMode,
  type CaliperUnit,
  type PaperPresetId,
  type PaperThicknessFieldErrors,
  type PaperThicknessInput,
  type SheetUnit,
  type StackUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const checkClass = 'h-4 w-4 rounded border-border text-accent';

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

interface Props {
  input: PaperThicknessInput;
  errors: PaperThicknessFieldErrors;
  onChange: (next: PaperThicknessInput) => void;
}

export function PaperThicknessForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<PaperThicknessInput>) =>
    onChange({ ...input, ...patch });

  const applyPreset = (id: PaperPresetId) => {
    if (id === 'custom') {
      set({ preset: id });
      return;
    }
    const p = PAPER_PRESETS[id];
    set({
      preset: id,
      sheetValue: String(p.thicknessMm),
      sheetUnit: 'mm',
      reamSheetMm: String(p.thicknessMm),
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Stack thickness = sheets × sheet thickness. Paper caliper points are
        thickness points (1 pt = 0.001 in), not typographic font points.
      </p>

      <div>
        <p className={`${labelClass} mb-2`}>Calculation mode</p>
        <div className="grid gap-2">
          {(Object.keys(MODE_LABELS) as CalcMode[]).map((m) => (
            <label
              key={m}
              className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="pt-mode"
                className={checkClass}
                checked={input.mode === m}
                onChange={() => set({ mode: m })}
              />
              {MODE_LABELS[m]}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Examples
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PRESETS.map((ex) => (
            <button
              key={ex.id}
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
              onClick={() => set({ ...ex.patch })}
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      {input.mode === 'sheetThickness' || input.mode === 'sheetCount' ? (
        <div>
          <label className={labelClass} htmlFor="pt-stack">
            Stack thickness
          </label>
          <div className="flex gap-2">
            <FieldShell error={errors.stackValue}>
              <input
                id="pt-stack"
                className={inputClass}
                inputMode="decimal"
                value={input.stackValue}
                onChange={(e) => set({ stackValue: e.target.value })}
              />
            </FieldShell>
            <select
              className={`${selectClass} w-[7.5rem] shrink-0`}
              value={input.stackUnit}
              onChange={(e) =>
                set({ stackUnit: e.target.value as StackUnit })
              }
              aria-label="Stack unit"
            >
              {(Object.keys(STACK_UNIT_LABELS) as StackUnit[]).map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          {errors.stackValue ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.stackValue}
            </p>
          ) : null}
        </div>
      ) : null}

      {input.mode === 'sheetThickness' || input.mode === 'stackThickness' ? (
        <div>
          <label className={labelClass} htmlFor="pt-sheets">
            Paper sheets in the stack
          </label>
          <FieldShell error={errors.sheets}>
            <input
              id="pt-sheets"
              className={inputClass}
              inputMode="numeric"
              value={input.sheets}
              onChange={(e) => set({ sheets: e.target.value })}
            />
          </FieldShell>
          {errors.sheets ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.sheets}
            </p>
          ) : null}
        </div>
      ) : null}

      {input.mode === 'stackThickness' || input.mode === 'sheetCount' ? (
        <div>
          <label className={labelClass} htmlFor="pt-sheet">
            Paper thickness
          </label>
          <div className="flex gap-2">
            <FieldShell error={errors.sheetValue}>
              <input
                id="pt-sheet"
                className={inputClass}
                inputMode="decimal"
                value={input.sheetValue}
                onChange={(e) =>
                  set({ sheetValue: e.target.value, preset: 'custom' })
                }
              />
            </FieldShell>
            <select
              className={`${selectClass} w-[7.5rem] shrink-0`}
              value={input.sheetUnit}
              onChange={(e) =>
                set({ sheetUnit: e.target.value as SheetUnit })
              }
              aria-label="Sheet unit"
            >
              {(Object.keys(SHEET_UNIT_LABELS) as SheetUnit[]).map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          {errors.sheetValue ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.sheetValue}
            </p>
          ) : null}
        </div>
      ) : null}

      {input.mode === 'caliperConvert' ? (
        <div>
          <label className={labelClass} htmlFor="pt-cal">
            Caliper / thickness
          </label>
          <div className="flex gap-2">
            <FieldShell error={errors.caliperValue}>
              <input
                id="pt-cal"
                className={inputClass}
                inputMode="decimal"
                value={input.caliperValue}
                onChange={(e) => set({ caliperValue: e.target.value })}
              />
            </FieldShell>
            <select
              className={`${selectClass} w-[7.5rem] shrink-0`}
              value={input.caliperUnit}
              onChange={(e) =>
                set({ caliperUnit: e.target.value as CaliperUnit })
              }
              aria-label="Caliper unit"
            >
              {(Object.keys(CALIPER_UNIT_LABELS) as CaliperUnit[]).map((u) => (
                <option key={u} value={u}>
                  {CALIPER_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          {errors.caliperValue ? (
            <p className="mt-1 text-xs text-rose-600" role="alert">
              {errors.caliperValue}
            </p>
          ) : null}
        </div>
      ) : null}

      <section className={sectionClass}>
        <label className={labelClass} htmlFor="pt-preset">
          Paper type preset (optional)
        </label>
        <select
          id="pt-preset"
          className={selectClass}
          value={input.preset}
          onChange={(e) => applyPreset(e.target.value as PaperPresetId)}
        >
          <option value="custom">Custom / measured</option>
          {(Object.keys(PAPER_PRESETS) as Exclude<PaperPresetId, 'custom'>[]).map(
            (id) => (
              <option key={id} value={id}>
                {PAPER_PRESETS[id].label}
              </option>
            )
          )}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">
          Actual paper thickness varies by manufacturer and paper grade.
          {input.preset !== 'custom'
            ? ` ${PAPER_PRESETS[input.preset].note}`
            : ''}
        </p>
      </section>

      <section className={sectionClass}>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.showGsm}
            onChange={(e) => set({ showGsm: e.target.checked })}
          />
          GSM thickness estimate
        </label>
        {input.showGsm ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="pt-gsm">
                GSM (g/m²)
              </label>
              <FieldShell error={errors.gsm}>
                <input
                  id="pt-gsm"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.gsm}
                  onChange={(e) => set({ gsm: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="pt-dens">
                Apparent density (g/cm³)
              </label>
              <FieldShell error={errors.density}>
                <input
                  id="pt-dens"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.density}
                  onChange={(e) => set({ density: e.target.value })}
                />
              </FieldShell>
            </div>
            <p className="sm:col-span-2 text-xs text-muted-foreground">
              Estimate only: t(mm) = GSM ÷ (1000 × ρ). Same GSM can have
              different thickness.
            </p>
          </div>
        ) : null}
      </section>

      <section className={sectionClass}>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className={checkClass}
            checked={input.showReam}
            onChange={(e) => set({ showReam: e.target.checked })}
          />
          Ream stack estimator
        </label>
        {input.showReam ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="pt-reams">
                Reams
              </label>
              <FieldShell error={errors.reams}>
                <input
                  id="pt-reams"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.reams}
                  onChange={(e) => set({ reams: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="pt-spr">
                Sheets / ream
              </label>
              <FieldShell error={errors.sheetsPerReam}>
                <input
                  id="pt-spr"
                  className={inputClass}
                  inputMode="numeric"
                  value={input.sheetsPerReam}
                  onChange={(e) => set({ sheetsPerReam: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="pt-rsm">
                Sheet mm
              </label>
              <FieldShell error={errors.reamSheetMm}>
                <input
                  id="pt-rsm"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.reamSheetMm}
                  onChange={(e) => set({ reamSheetMm: e.target.value })}
                />
              </FieldShell>
            </div>
          </div>
        ) : null}
      </section>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
