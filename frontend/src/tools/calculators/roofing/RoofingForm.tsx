'use client';

import { Button } from '@/components/ui/button';
import { PITCH_RISES } from './calculation';
import { RoofPitchDiagram, RoofStructureDiagram } from './diagrams';
import type {
  AreaFieldErrors,
  AreaInput,
  AreaMode,
  AreaResult,
  MaterialFieldErrors,
  MaterialInput,
  MaterialResult,
} from './types';
import {
  AREA_OPTIONS,
  LENGTH_OPTIONS,
  areaSymbol,
  formatNum,
  type AreaUnit,
  type LengthUnit,
} from './units';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const btnGreen = 'bg-emerald-600 text-white hover:bg-emerald-700';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  areaInput: AreaInput;
  areaErrors: AreaFieldErrors;
  areaResult: AreaResult | null;
  materialInput: MaterialInput;
  materialErrors: MaterialFieldErrors;
  materialResult: MaterialResult | null;
  onAreaChange: (next: AreaInput) => void;
  onMaterialChange: (next: MaterialInput) => void;
  onAreaCalculate: () => void;
  onAreaClear: () => void;
  onMaterialCalculate: () => void;
  onMaterialClear: () => void;
  onUseCalculatedArea: () => void;
}

export function RoofingForm({
  areaInput,
  areaErrors,
  areaResult,
  materialInput,
  materialErrors,
  materialResult,
  onAreaChange,
  onMaterialChange,
  onAreaCalculate,
  onAreaClear,
  onMaterialCalculate,
  onMaterialClear,
  onUseCalculatedArea,
}: Props) {
  const setA = (patch: Partial<AreaInput>) =>
    onAreaChange({ ...areaInput, ...patch });
  const setM = (patch: Partial<MaterialInput>) =>
    onMaterialChange({ ...materialInput, ...patch });

  const setMode = (mode: AreaMode) => {
    if (mode === 'angle' && areaInput.mode === 'pitch') {
      const deg = (Math.atan(areaInput.pitchRise / 12) * 180) / Math.PI;
      setA({ mode, angleDeg: formatNum(deg, 3) });
    } else {
      setA({ mode });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="mb-3 text-base font-semibold text-accent">
          Roofing Area Calculator
        </h2>
        <div className={panelClass}>
          <div className="flex flex-wrap gap-2">
            {(['pitch', 'angle'] as AreaMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  areaInput.mode === mode
                    ? 'bg-accent text-white'
                    : 'border border-border bg-white text-accent hover:bg-muted/40'
                }`}
                onClick={() => setMode(mode)}
              >
                {mode === 'pitch' ? 'Roof Pitch' : 'Roof Angle'}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="rf-base">
                House base area
              </label>
              <div className="flex gap-2">
                <input
                  id="rf-base"
                  className={inputClass}
                  inputMode="decimal"
                  value={areaInput.baseArea}
                  onChange={(e) => setA({ baseArea: e.target.value })}
                />
                <select
                  className={`${selectClass} w-[5.5rem] shrink-0`}
                  value={areaInput.baseUnit}
                  aria-label="Base area unit"
                  onChange={(e) =>
                    setA({ baseUnit: e.target.value as AreaUnit })
                  }
                >
                  {AREA_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={areaErrors.baseArea} />
            </div>
          </div>

          {areaInput.mode === 'pitch' ? (
            <div>
              <label className={labelClass} htmlFor="rf-pitch">
                Roof pitch
              </label>
              <select
                id="rf-pitch"
                className={selectClass}
                value={areaInput.pitchRise}
                onChange={(e) => setA({ pitchRise: Number(e.target.value) })}
              >
                {PITCH_RISES.map((r) => (
                  <option key={r} value={r}>
                    {r}/12
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className={labelClass} htmlFor="rf-angle">
                Roof angle (degrees)
              </label>
              <input
                id="rf-angle"
                className={inputClass}
                inputMode="decimal"
                value={areaInput.angleDeg}
                onChange={(e) => setA({ angleDeg: e.target.value })}
              />
              <FieldError message={areaErrors.angleDeg} />
            </div>
          )}

          <div>
            <label className={labelClass} htmlFor="rf-eaves">
              Eaves stick out
            </label>
            <div className="flex gap-2">
              <input
                id="rf-eaves"
                className={inputClass}
                inputMode="decimal"
                value={areaInput.eaves}
                onChange={(e) => setA({ eaves: e.target.value })}
              />
              <select
                className={`${selectClass} w-[5.5rem] shrink-0`}
                value={areaInput.eavesUnit}
                aria-label="Eaves unit"
                onChange={(e) =>
                  setA({ eavesUnit: e.target.value as LengthUnit })
                }
              >
                {LENGTH_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <label className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={areaInput.squareFootprintApprox}
                onChange={(e) =>
                  setA({ squareFootprintApprox: e.target.checked })
                }
              />
              Approximate square footprint for eaves (estimate)
            </label>
            <FieldError message={areaErrors.eaves} />
          </div>

          <div>
            <label className={labelClass} htmlFor="rf-price">
              Price (optional)
            </label>
            <div className="flex gap-2">
              <input
                id="rf-price"
                className={inputClass}
                inputMode="decimal"
                value={areaInput.price}
                placeholder="—"
                onChange={(e) => setA({ price: e.target.value })}
              />
              <select
                className={`${selectClass} min-w-[6.5rem] shrink-0`}
                value={areaInput.priceUnit}
                aria-label="Price area unit"
                onChange={(e) =>
                  setA({ priceUnit: e.target.value as AreaUnit })
                }
              >
                {AREA_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    /{o.label}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={areaErrors.price} />
          </div>

          <FieldError message={areaErrors.form} />
          <div className="flex flex-wrap gap-2">
            <Button type="button" className={btnGreen} onClick={onAreaCalculate}>
              Calculate
            </Button>
            <Button type="button" variant="outline" onClick={onAreaClear}>
              Clear
            </Button>
          </div>

          {areaResult ? (
            <div
              className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4"
              aria-live="polite"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {areaResult.primaryLabel}
              </p>
              <p className="mt-1 text-2xl font-semibold text-accent">
                {areaResult.primaryValue}
              </p>
              <dl className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">House base</dt>
                  <dd className="font-medium text-accent">
                    {formatNum(areaResult.baseAreaDisplay, 4)}{' '}
                    {areaSymbol(areaResult.baseUnit)}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Pitch / angle</dt>
                  <dd className="font-medium text-accent">
                    {areaResult.pitchLabel} · {formatNum(areaResult.angleDeg, 3)}°
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Slope factor</dt>
                  <dd className="font-medium text-accent">
                    {formatNum(areaResult.slopeFactor, 6)}
                  </dd>
                </div>
                {areaResult.costLabel ? (
                  <div>
                    <dt className="text-muted-foreground">Estimated cost</dt>
                    <dd className="font-medium text-accent">
                      {areaResult.costLabel}
                    </dd>
                  </div>
                ) : null}
              </dl>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {areaResult.eavesNote}
              </p>
            </div>
          ) : null}

          <RoofPitchDiagram
            rise={
              areaInput.mode === 'pitch'
                ? areaInput.pitchRise
                : Math.max(
                    0,
                    Math.round(
                      12 * Math.tan((Number(areaInput.angleDeg) * Math.PI) / 180),
                    ),
                  )
            }
            angleDeg={
              areaResult?.angleDeg ??
              (areaInput.mode === 'angle'
                ? Number(areaInput.angleDeg)
                : undefined)
            }
          />
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-base font-semibold text-accent">
          Roofing Material Calculator
        </h2>
        <div className={panelClass}>
          <div>
            <label className={labelClass} htmlFor="rf-mat-area">
              Roof area
            </label>
            <div className="flex flex-wrap gap-2">
              <input
                id="rf-mat-area"
                className={`${inputClass} min-w-[8rem] flex-1`}
                inputMode="decimal"
                value={materialInput.roofArea}
                onChange={(e) => setM({ roofArea: e.target.value })}
              />
              <select
                className={`${selectClass} w-[5.5rem] shrink-0`}
                value={materialInput.roofUnit}
                aria-label="Roof area unit"
                onChange={(e) =>
                  setM({ roofUnit: e.target.value as AreaUnit })
                }
              >
                {AREA_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className="mt-2 text-sm font-medium text-sky-700 underline-offset-2 hover:underline disabled:opacity-40"
              disabled={!areaResult}
              onClick={onUseCalculatedArea}
            >
              Use calculated roof area
            </button>
            <FieldError message={materialErrors.roofArea} />
          </div>

          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={materialInput.wasteEnabled}
              onChange={(e) => setM({ wasteEnabled: e.target.checked })}
            />
            Include waste allowance
          </label>
          {materialInput.wasteEnabled ? (
            <div>
              <label className={labelClass} htmlFor="rf-waste">
                Waste (%)
              </label>
              <input
                id="rf-waste"
                className={inputClass}
                inputMode="decimal"
                value={materialInput.wastePercent}
                onChange={(e) => setM({ wastePercent: e.target.value })}
              />
              <FieldError message={materialErrors.wastePercent} />
            </div>
          ) : null}

          <div>
            <label className={labelClass} htmlFor="rf-mat-price">
              Price (optional)
            </label>
            <div className="flex gap-2">
              <input
                id="rf-mat-price"
                className={inputClass}
                inputMode="decimal"
                value={materialInput.price}
                placeholder="—"
                onChange={(e) => setM({ price: e.target.value })}
              />
              <select
                className={`${selectClass} min-w-[6.5rem] shrink-0`}
                value={materialInput.priceUnit}
                onChange={(e) =>
                  setM({ priceUnit: e.target.value as AreaUnit })
                }
              >
                {AREA_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    /{o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={materialInput.packageEnabled}
              onChange={(e) => setM({ packageEnabled: e.target.checked })}
            />
            Estimate packages from coverage
          </label>
          {materialInput.packageEnabled ? (
            <div>
              <label className={labelClass} htmlFor="rf-cov">
                Coverage per package
              </label>
              <div className="flex gap-2">
                <input
                  id="rf-cov"
                  className={inputClass}
                  inputMode="decimal"
                  value={materialInput.coveragePerPackage}
                  onChange={(e) =>
                    setM({ coveragePerPackage: e.target.value })
                  }
                />
                <select
                  className={`${selectClass} w-[5.5rem] shrink-0`}
                  value={materialInput.coverageUnit}
                  onChange={(e) =>
                    setM({ coverageUnit: e.target.value as AreaUnit })
                  }
                >
                  {AREA_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={materialErrors.coveragePerPackage} />
            </div>
          ) : null}

          <FieldError message={materialErrors.form} />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              className={btnGreen}
              onClick={onMaterialCalculate}
            >
              Calculate
            </Button>
            <Button type="button" variant="outline" onClick={onMaterialClear}>
              Clear
            </Button>
          </div>

          {materialResult ? (
            <div
              className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4"
              aria-live="polite"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {materialResult.primaryLabel}
              </p>
              <p className="mt-1 text-2xl font-semibold text-accent">
                {materialResult.primaryValue}
              </p>
              <dl className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">Roof area</dt>
                  <dd className="font-medium text-accent">
                    {formatNum(materialResult.roofAreaDisplay, 4)}{' '}
                    {areaSymbol(materialResult.roofUnit)}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Waste</dt>
                  <dd className="font-medium text-accent">
                    {materialResult.wastePercent}% (
                    {formatNum(materialResult.wasteAreaDisplay, 4)}{' '}
                    {areaSymbol(materialResult.roofUnit)})
                  </dd>
                </div>
                {materialResult.costLabel ? (
                  <div>
                    <dt className="text-muted-foreground">Estimated cost</dt>
                    <dd className="font-medium text-accent">
                      {materialResult.costLabel}
                    </dd>
                  </div>
                ) : null}
                {materialResult.packages != null ? (
                  <div>
                    <dt className="text-muted-foreground">Packages</dt>
                    <dd className="font-medium text-accent">
                      {materialResult.packages}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          ) : null}

          <RoofStructureDiagram />
        </div>
      </div>
    </div>
  );
}
