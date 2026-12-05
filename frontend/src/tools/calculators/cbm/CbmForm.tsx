'use client';

import {
  formatCbm,
  formatPct,
  formatWeight,
} from './calculation';
import {
  CONTAINERS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  SHIPPING_TYPES,
  WEIGHT_UNITS,
  createDefaultPackage,
  type CbmFieldErrors,
  type CbmInput,
  type CbmResult,
  type ContainerType,
  type LengthUnit,
  type PackageRow,
  type ShippingType,
  type WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: CbmInput;
  errors: CbmFieldErrors;
  result: CbmResult | null;
  onChange: (next: CbmInput) => void;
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

export function CbmForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<CbmInput>) =>
    onChange({ ...input, ...partial });

  const setShipping = (shippingType: ShippingType) => {
    const def = SHIPPING_TYPES.find((s) => s.value === shippingType);
    patch({
      shippingType,
      volumetricDivisor:
        def?.defaultDivisor != null
          ? String(def.defaultDivisor)
          : input.volumetricDivisor,
    });
  };

  const updatePackage = (id: string, partial: Partial<PackageRow>) => {
    patch({
      multiPackage: true,
      packages: input.packages.map((p) =>
        p.id === id ? { ...p, ...partial } : p
      ),
    });
  };

  const addPackage = () => {
    patch({
      multiPackage: true,
      packages: [
        ...input.packages,
        createDefaultPackage({ name: `Carton ${input.packages.length + 1}` }),
      ],
    });
  };

  const removePackage = (id: string) => {
    if (input.packages.length <= 1) {
      patch({
        multiPackage: true,
        packages: [createDefaultPackage({ name: 'Carton' })],
      });
      return;
    }
    patch({
      packages: input.packages.filter((p) => p.id !== id),
    });
  };

  const duplicatePackage = (id: string) => {
    const src = input.packages.find((p) => p.id === id);
    if (!src) return;
    patch({
      multiPackage: true,
      packages: [
        ...input.packages,
        createDefaultPackage({
          ...src,
          name: `${src.name || 'Carton'} (copy)`,
        }),
      ],
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-accent">Carton properties</h3>
          <label className="flex items-center gap-2 text-xs text-accent">
            <input
              type="checkbox"
              checked={input.multiPackage}
              onChange={(e) => {
                const on = e.target.checked;
                if (on) {
                  patch({
                    multiPackage: true,
                    packages:
                      input.packages.length > 0
                        ? input.packages
                        : [
                            createDefaultPackage({
                              length: input.length,
                              width: input.width,
                              height: input.height,
                              lengthUnit: input.lengthUnit,
                              weight: input.weight,
                              weightUnit: input.weightUnit,
                              quantity: input.quantity,
                            }),
                          ],
                  });
                } else {
                  const first = input.packages[0];
                  patch({
                    multiPackage: false,
                    length: first?.length ?? input.length,
                    width: first?.width ?? input.width,
                    height: first?.height ?? input.height,
                    lengthUnit: first?.lengthUnit ?? input.lengthUnit,
                    weight: first?.weight ?? input.weight,
                    weightUnit: first?.weightUnit ?? input.weightUnit,
                    quantity: first?.quantity ?? input.quantity,
                  });
                }
              }}
            />
            Multiple package sizes
          </label>
        </div>

        {!input.multiPackage ? (
          <div className="mt-3 space-y-3">
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <div>
                <label className={labelClass} htmlFor="cbm-l">
                  Length
                </label>
                <input
                  id="cbm-l"
                  className={inputClass}
                  value={input.length}
                  onChange={(e) => patch({ length: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.length} />
              </div>
              <div>
                <label className={labelClass} htmlFor="cbm-lu">
                  Unit
                </label>
                <select
                  id="cbm-lu"
                  className={selectClass}
                  value={input.lengthUnit}
                  onChange={(e) =>
                    patch({ lengthUnit: e.target.value as LengthUnit })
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
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={labelClass} htmlFor="cbm-w">
                  Width
                </label>
                <input
                  id="cbm-w"
                  className={inputClass}
                  value={input.width}
                  onChange={(e) => patch({ width: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.width} />
              </div>
              <div>
                <label className={labelClass} htmlFor="cbm-h">
                  Height
                </label>
                <input
                  id="cbm-h"
                  className={inputClass}
                  value={input.height}
                  onChange={(e) => patch({ height: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.height} />
              </div>
            </div>
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <div>
                <label className={labelClass} htmlFor="cbm-wt">
                  Weight per box
                </label>
                <input
                  id="cbm-wt"
                  className={inputClass}
                  value={input.weight}
                  onChange={(e) => patch({ weight: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.weight} />
              </div>
              <div>
                <label className={labelClass} htmlFor="cbm-wtu">
                  Unit
                </label>
                <select
                  id="cbm-wtu"
                  className={selectClass}
                  value={input.weightUnit}
                  onChange={(e) =>
                    patch({ weightUnit: e.target.value as WeightUnit })
                  }
                >
                  {WEIGHT_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="cbm-qty">
                Quantity
              </label>
              <input
                id="cbm-qty"
                className={inputClass}
                value={input.quantity}
                onChange={(e) => patch({ quantity: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.quantity} />
            </div>
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            <FieldError message={errors.packages} />
            {input.packages.map((p, idx) => (
              <div
                key={p.id}
                className="rounded-lg border border-border bg-white px-3 py-3"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <input
                    className={inputClass}
                    value={p.name}
                    onChange={(e) =>
                      updatePackage(p.id, { name: e.target.value })
                    }
                    placeholder={`Package ${idx + 1}`}
                    aria-label={`Package ${idx + 1} name`}
                  />
                  <div className="flex gap-1">
                    <button
                      type="button"
                      className="rounded-lg border border-border px-2 py-1 text-xs"
                      onClick={() => duplicatePackage(p.id)}
                    >
                      Duplicate
                    </button>
                    <button
                      type="button"
                      className="rounded-lg border border-border px-2 py-1 text-xs text-destructive"
                      onClick={() => removePackage(p.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  <input
                    className={inputClass}
                    value={p.length}
                    onChange={(e) =>
                      updatePackage(p.id, { length: e.target.value })
                    }
                    placeholder="L"
                    inputMode="decimal"
                    aria-label={`${p.name} length`}
                  />
                  <input
                    className={inputClass}
                    value={p.width}
                    onChange={(e) =>
                      updatePackage(p.id, { width: e.target.value })
                    }
                    placeholder="W"
                    inputMode="decimal"
                    aria-label={`${p.name} width`}
                  />
                  <input
                    className={inputClass}
                    value={p.height}
                    onChange={(e) =>
                      updatePackage(p.id, { height: e.target.value })
                    }
                    placeholder="H"
                    inputMode="decimal"
                    aria-label={`${p.name} height`}
                  />
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <select
                    className={selectClass}
                    value={p.lengthUnit}
                    onChange={(e) =>
                      updatePackage(p.id, {
                        lengthUnit: e.target.value as LengthUnit,
                      })
                    }
                    aria-label={`${p.name} length unit`}
                  >
                    {LENGTH_UNITS.map((u) => (
                      <option key={u.value} value={u.value}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                  <input
                    className={inputClass}
                    value={p.weight}
                    onChange={(e) =>
                      updatePackage(p.id, { weight: e.target.value })
                    }
                    placeholder="Weight"
                    inputMode="decimal"
                    aria-label={`${p.name} weight`}
                  />
                  <select
                    className={selectClass}
                    value={p.weightUnit}
                    onChange={(e) =>
                      updatePackage(p.id, {
                        weightUnit: e.target.value as WeightUnit,
                      })
                    }
                    aria-label={`${p.name} weight unit`}
                  >
                    {WEIGHT_UNITS.map((u) => (
                      <option key={u.value} value={u.value}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                  <input
                    className={inputClass}
                    value={p.quantity}
                    onChange={(e) =>
                      updatePackage(p.id, { quantity: e.target.value })
                    }
                    placeholder="Qty"
                    inputMode="numeric"
                    aria-label={`${p.name} quantity`}
                  />
                </div>
                {result?.packages.find((r) => r.id === p.id) ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Line CBM:{' '}
                    {formatCbm(
                      result.packages.find((r) => r.id === p.id)!.totalCbm
                    )}{' '}
                    m³
                  </p>
                ) : null}
              </div>
            ))}
            <button
              type="button"
              className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent"
              onClick={addPackage}
            >
              Add package
            </button>
            {(errors.length || errors.width || errors.height || errors.weight || errors.quantity) ? (
              <FieldError
                message={
                  errors.length ||
                  errors.width ||
                  errors.height ||
                  errors.weight ||
                  errors.quantity
                }
              />
            ) : null}
          </div>
        )}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Cargo properties</h3>
        {result ? (
          <div className="mt-3">
            <Stat label="Total volume" value={`${formatCbm(result.totalCbm)} m³`} />
            <Stat
              label="CBM per primary box"
              value={`${formatCbm(result.cbmPerBox)} m³`}
            />
            <Stat
              label="Total weight"
              value={`${formatWeight(result.totalWeightKg)} kg`}
            />
            <Stat
              label="Weight per primary box"
              value={`${formatWeight(result.weightPerBoxKg)} kg`}
            />
            <Stat label="Package count" value={String(result.totalPackages)} />
            <Stat
              label="Density"
              value={
                result.densityKgM3 != null
                  ? `${formatWeight(result.densityKgM3)} kg/m³`
                  : '—'
              }
            />
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid carton dimensions to see cargo totals.
          </p>
        )}
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Shipping</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="cbm-ship">
              Shipping type
            </label>
            <select
              id="cbm-ship"
              className={selectClass}
              value={input.shippingType}
              onChange={(e) => setShipping(e.target.value as ShippingType)}
            >
              {SHIPPING_TYPES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="cbm-div">
              Volumetric divisor (cm³/kg)
            </label>
            <input
              id="cbm-div"
              className={inputClass}
              value={input.volumetricDivisor}
              onChange={(e) => patch({ volumetricDivisor: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 6000 for air"
            />
            <FieldError message={errors.volumetricDivisor} />
            <p className="mt-1 text-xs text-muted-foreground">
              Leave blank to skip volumetric weight. Carriers differ—do not
              assume one divisor for all modes.
            </p>
          </div>
          <div>
            <label className={labelClass} htmlFor="cbm-ct">
              Container type
            </label>
            <select
              id="cbm-ct"
              className={selectClass}
              value={input.containerType}
              onChange={(e) =>
                patch({ containerType: e.target.value as ContainerType })
              }
            >
              {CONTAINERS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label} (~{c.volumeM3} m³)
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="cbm-cc">
              Number of containers
            </label>
            <input
              id="cbm-cc"
              className={inputClass}
              value={input.containerCount}
              onChange={(e) => patch({ containerCount: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.containerCount} />
          </div>
        </div>
      </div>

      {result ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">Total CBM</h3>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
              {formatCbm(result.totalCbm)} m³
            </p>
            <div className="mt-2">
              <Stat
                label="Per primary box"
                value={`${formatCbm(result.cbmPerBox)} m³`}
              />
              <Stat label="Pieces" value={String(result.totalPackages)} />
            </div>
          </div>
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">Total weight</h3>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
              {formatWeight(result.totalWeightKg)} kg
            </p>
            <div className="mt-2">
              <Stat
                label="Per primary box"
                value={`${formatWeight(result.weightPerBoxKg)} kg`}
              />
            </div>
          </div>
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">
              Volumetric / chargeable
            </h3>
            <div className="mt-2">
              <Stat
                label="Volumetric weight"
                value={
                  result.volumetricWeightKg != null
                    ? `${formatWeight(result.volumetricWeightKg)} kg`
                    : '—'
                }
              />
              <Stat
                label="Divisor"
                value={
                  result.volumetricDivisor != null
                    ? String(result.volumetricDivisor)
                    : '—'
                }
              />
              <Stat label="Mode" value={result.shippingLabel} />
              <Stat
                label="Chargeable"
                value={`${formatWeight(result.chargeableWeightKg ?? NaN)} kg`}
              />
              <Stat
                label="Basis"
                value={
                  result.chargeableBasis === 'volumetric'
                    ? 'Volumetric (higher)'
                    : result.chargeableBasis === 'actual'
                      ? 'Actual (higher)'
                      : 'Actual only (non-air rule)'
                }
              />
            </div>
          </div>
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">
              Container utilization
            </h3>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
              {result.utilizationPct != null
                ? formatPct(result.utilizationPct)
                : '—'}
            </p>
            <div className="mt-2">
              <Stat label="Type" value={result.containerLabel} />
              <Stat
                label="Capacity each"
                value={`${formatCbm(result.containerCapacityM3)} m³`}
              />
              <Stat
                label="Total capacity"
                value={`${formatCbm(result.totalContainerCapacityM3)} m³`}
              />
              <Stat
                label="Remaining"
                value={`${formatCbm(result.remainingM3)} m³`}
              />
            </div>
            {result.overCapacity ? (
              <p className="mt-2 text-xs text-destructive" role="alert">
                Cargo volume exceeds selected container capacity. Remaining
                shown as 0 m³.
              </p>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">
                Nominal internal volume is approximate—not guaranteed usable
                loadable space.
              </p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
