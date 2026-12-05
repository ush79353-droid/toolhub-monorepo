'use client';

import { convertLength } from './calculation';
import { formatNum } from './calculation';
import { PALLET_PRESETS, presetById, type PalletPresetId } from './presets';
import { PalletStackViz } from './PalletStackViz';
import {
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  MASS_UNITS,
  type LengthUnit,
  type MassUnit,
  type PalletFieldErrors,
  type PalletInput,
  type PalletResult,
  type WeightMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: PalletInput;
  errors: PalletFieldErrors;
  result: PalletResult | null;
  onChange: (next: PalletInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

export function PalletForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<PalletInput>) =>
    onChange({ ...input, ...partial });

  const applyPreset = (id: PalletPresetId) => {
    const preset = presetById(id);
    if (id === 'custom') {
      patch({ presetId: id });
      return;
    }
    const lenMm = preset.lengthMm!;
    const widMm = preset.widthMm!;
    const unit = input.palletUnit;
    patch({
      presetId: id,
      length: String(Number(convertLength(lenMm, 'mm', unit).toFixed(6))),
      width: String(Number(convertLength(widMm, 'mm', unit).toFixed(6))),
    });
  };

  const changePalletUnit = (next: LengthUnit) => {
    if (next === input.palletUnit) return;
    const L = Number(input.length.trim().replace(/,/g, ''));
    const W = Number(input.width.trim().replace(/,/g, ''));
    const nextPatch: Partial<PalletInput> = { palletUnit: next };
    if (Number.isFinite(L) && L > 0) {
      nextPatch.length = String(
        Number(convertLength(L, input.palletUnit, next).toFixed(6))
      );
    }
    if (Number.isFinite(W) && W > 0) {
      nextPatch.width = String(
        Number(convertLength(W, input.palletUnit, next).toFixed(6))
      );
    }
    patch(nextPatch);
  };

  const changeHeightUnit = (next: LengthUnit) => {
    if (next === input.heightUnit) return;
    const H = Number(input.maxLoadHeight.trim().replace(/,/g, ''));
    if (Number.isFinite(H) && H > 0) {
      patch({
        heightUnit: next,
        maxLoadHeight: String(
          Number(convertLength(H, input.heightUnit, next).toFixed(6))
        ),
      });
      return;
    }
    patch({ heightUnit: next });
  };

  const changePackageUnit = (next: LengthUnit) => {
    if (next === input.packageUnit) return;
    const conv = (raw: string) => {
      const n = Number(raw.trim().replace(/,/g, ''));
      if (!(Number.isFinite(n) && n > 0)) return raw;
      return String(
        Number(convertLength(n, input.packageUnit, next).toFixed(6))
      );
    };
    patch({
      packageUnit: next,
      sideA: conv(input.sideA),
      sideB: conv(input.sideB),
      sideC: conv(input.sideC),
    });
  };

  const isCustom = input.presetId === 'custom';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Pallet Dimensions</h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="pal-preset">
              Pallet type
            </label>
            <select
              id="pal-preset"
              className={selectClass}
              value={input.presetId}
              onChange={(e) => applyPreset(e.target.value as PalletPresetId)}
            >
              {PALLET_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className={labelClass}>Take weight into account</span>
            <div className="mt-1 flex gap-4 text-sm text-accent">
              {(['no', 'yes'] as WeightMode[]).map((mode) => (
                <label key={mode} className="flex items-center gap-2">
                  <input
                    type="radio"
                    checked={input.weightMode === mode}
                    onChange={() => patch({ weightMode: mode })}
                  />
                  {mode === 'no' ? 'No' : 'Yes'}
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-[1fr_4.5rem] gap-2">
            <div>
              <label className={labelClass} htmlFor="pal-l">
                Length
              </label>
              <input
                id="pal-l"
                className={inputClass}
                value={input.length}
                disabled={!isCustom}
                onChange={(e) =>
                  patch({ length: e.target.value, presetId: 'custom' })
                }
                inputMode="decimal"
              />
              <FieldError message={errors.length} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pal-unit">
                Unit
              </label>
              <select
                id="pal-unit"
                className={selectClass}
                value={input.palletUnit}
                onChange={(e) =>
                  changePalletUnit(e.target.value as LengthUnit)
                }
              >
                {LENGTH_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="pal-w">
              Width
            </label>
            <input
              id="pal-w"
              className={inputClass}
              value={input.width}
              disabled={!isCustom}
              onChange={(e) =>
                patch({ width: e.target.value, presetId: 'custom' })
              }
              inputMode="decimal"
            />
            <FieldError message={errors.width} />
          </div>

          <div className="grid grid-cols-[1fr_4.5rem] gap-2">
            <div>
              <label className={labelClass} htmlFor="pal-h">
                Maximum load height
              </label>
              <input
                id="pal-h"
                className={inputClass}
                value={input.maxLoadHeight}
                onChange={(e) => patch({ maxLoadHeight: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.maxLoadHeight} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pal-hu">
                Unit
              </label>
              <select
                id="pal-hu"
                className={selectClass}
                value={input.heightUnit}
                onChange={(e) =>
                  changeHeightUnit(e.target.value as LengthUnit)
                }
              >
                {LENGTH_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {result ? (
            <Stat
              label="Pallet volume"
              value={`${formatNum(result.palletVolumeM3, 4)} m³`}
            />
          ) : (
            <p className="text-xs text-muted-foreground">
              Pallet volume appears after length, width, and max height are
              valid.
            </p>
          )}

          {input.weightMode === 'yes' ? (
            <div className="space-y-3 border-t border-border/60 pt-3">
              <div>
                <label className={labelClass} htmlFor="pal-tare">
                  Pallet tare weight
                </label>
                <input
                  id="pal-tare"
                  className={inputClass}
                  value={input.palletTare}
                  onChange={(e) => patch({ palletTare: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.palletTare} />
              </div>
              <div>
                <label className={labelClass} htmlFor="pal-maxw">
                  Maximum permissible load
                </label>
                <input
                  id="pal-maxw"
                  className={inputClass}
                  value={input.maxPalletLoad}
                  onChange={(e) => patch({ maxPalletLoad: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.maxPalletLoad} />
              </div>
              <div>
                <label className={labelClass} htmlFor="pal-pw">
                  Package weight
                </label>
                <input
                  id="pal-pw"
                  className={inputClass}
                  value={input.packageWeight}
                  onChange={(e) => patch({ packageWeight: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.packageWeight} />
              </div>
              <div>
                <label className={labelClass} htmlFor="pal-mu">
                  Mass unit
                </label>
                <select
                  id="pal-mu"
                  className={selectClass}
                  value={input.massUnit}
                  onChange={(e) =>
                    patch({ massUnit: e.target.value as MassUnit })
                  }
                >
                  {MASS_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Package dimensions
        </h3>
        <div className="mt-3 space-y-3">
          {(
            [
              ['sideA', 'Side A', errors.sideA],
              ['sideB', 'Side B', errors.sideB],
              ['sideC', 'Side C', errors.sideC],
            ] as const
          ).map(([key, label, err]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`pal-${key}`}>
                {label}
              </label>
              <input
                id={`pal-${key}`}
                className={inputClass}
                value={input[key]}
                onChange={(e) => patch({ [key]: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={err} />
            </div>
          ))}
          <div>
            <label className={labelClass} htmlFor="pal-pkg-u">
              Package unit
            </label>
            <select
              id="pal-pkg-u"
              className={selectClass}
              value={input.packageUnit}
              onChange={(e) =>
                changePackageUnit(e.target.value as LengthUnit)
              }
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Your result will appear here after filling all the fields.
          </p>
        ) : (
          <div className="mt-3 space-y-3">
            <p className="text-3xl font-semibold tabular-nums text-accent">
              {result.maxPackages}
            </p>
            <p className="text-sm text-muted-foreground">
              Maximum packages
              {result.weightLimited ? ' (weight-limited)' : ''}
            </p>
            <Stat
              label="Packages per layer"
              value={String(result.packagesPerLayer)}
            />
            <Stat label="Layers" value={String(result.layers)} />
            <Stat
              label="Orientation"
              value={result.orientationLabel}
            />
            <Stat
              label="Pallet volume"
              value={`${formatNum(result.palletVolumeM3, 4)} m³`}
            />
            <Stat
              label="Package volume"
              value={`${formatNum(result.packageVolumeM3, 6)} m³`}
            />
            <Stat
              label="Total package volume"
              value={`${formatNum(result.totalPackageVolumeM3, 4)} m³`}
            />
            <Stat
              label="Remaining volume"
              value={`${formatNum(result.remainingVolumeM3, 4)} m³`}
            />
            <p className="text-xs text-muted-foreground">
              {result.packingNote}
            </p>
            <PalletStackViz result={result} />
            {result.weightEnabled ? (
              <div className="border-t border-border/50 pt-2">
                <Stat
                  label="Total package weight"
                  value={
                    result.totalPackageWeightKg != null
                      ? `${formatNum(result.totalPackageWeightKg, 2)} kg`
                      : '—'
                  }
                />
                <Stat
                  label="Total loaded weight"
                  value={
                    result.totalLoadedWeightKg != null
                      ? `${formatNum(result.totalLoadedWeightKg, 2)} kg`
                      : '—'
                  }
                />
                <Stat
                  label="Remaining weight capacity"
                  value={
                    result.remainingWeightKg != null
                      ? `${formatNum(result.remainingWeightKg, 2)} kg`
                      : '—'
                  }
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  {result.weightStatus}
                </p>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
