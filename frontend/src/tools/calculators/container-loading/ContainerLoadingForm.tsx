'use client';

import {
  formatPct,
  formatVol,
  formatWeight,
} from './calculation';
import {
  CONTAINER_PRESETS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  WEIGHT_UNITS,
  createDefaultPackage,
  createEmptyInput,
  presetById,
  type ClFieldErrors,
  type ContainerLoadingInput,
  type ContainerLoadingResult,
  type ContainerPreset,
  type LengthUnit,
  type PackageRow,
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
  input: ContainerLoadingInput;
  errors: ClFieldErrors;
  result: ContainerLoadingResult | null;
  onChange: (next: ContainerLoadingInput) => void;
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

export function ContainerLoadingForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<ContainerLoadingInput>) =>
    onChange({ ...input, ...partial });

  const applyPreset = (preset: ContainerPreset) => {
    if (preset === 'custom') {
      patch({ containerPreset: 'custom' });
      return;
    }
    const next = createEmptyInput(preset);
    onChange({
      ...input,
      containerPreset: preset,
      containerLength: next.containerLength,
      containerWidth: next.containerWidth,
      containerHeight: next.containerHeight,
      containerLengthUnit: 'm',
      payloadKg: next.payloadKg,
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

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Container information
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="cl-preset">
              Container type
            </label>
            <select
              id="cl-preset"
              className={selectClass}
              value={input.containerPreset}
              onChange={(e) =>
                applyPreset(e.target.value as ContainerPreset)
              }
            >
              {CONTAINER_PRESETS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-muted-foreground">
              {presetById(input.containerPreset).note}
            </p>
          </div>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <div>
              <label className={labelClass} htmlFor="cl-cl">
                Internal length
              </label>
              <input
                id="cl-cl"
                className={inputClass}
                value={input.containerLength}
                onChange={(e) =>
                  patch({
                    containerLength: e.target.value,
                    containerPreset: 'custom',
                  })
                }
                inputMode="decimal"
              />
              <FieldError message={errors.containerLength} />
            </div>
            <div>
              <label className={labelClass} htmlFor="cl-cu">
                Unit
              </label>
              <select
                id="cl-cu"
                className={selectClass}
                value={input.containerLengthUnit}
                onChange={(e) =>
                  patch({
                    containerLengthUnit: e.target.value as LengthUnit,
                    containerPreset: 'custom',
                  })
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
              <label className={labelClass} htmlFor="cl-cw">
                Internal width
              </label>
              <input
                id="cl-cw"
                className={inputClass}
                value={input.containerWidth}
                onChange={(e) =>
                  patch({
                    containerWidth: e.target.value,
                    containerPreset: 'custom',
                  })
                }
                inputMode="decimal"
              />
              <FieldError message={errors.containerWidth} />
            </div>
            <div>
              <label className={labelClass} htmlFor="cl-ch">
                Internal height
              </label>
              <input
                id="cl-ch"
                className={inputClass}
                value={input.containerHeight}
                onChange={(e) =>
                  patch({
                    containerHeight: e.target.value,
                    containerPreset: 'custom',
                  })
                }
                inputMode="decimal"
              />
              <FieldError message={errors.containerHeight} />
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="cl-pay">
              Max payload (kg)
            </label>
            <input
              id="cl-pay"
              className={inputClass}
              value={input.payloadKg}
              onChange={(e) =>
                patch({
                  payloadKg: e.target.value,
                  containerPreset:
                    input.containerPreset === 'custom'
                      ? 'custom'
                      : input.containerPreset,
                })
              }
              inputMode="decimal"
            />
            <FieldError message={errors.payloadKg} />
            <p className="mt-1 text-xs text-muted-foreground">
              Payload is cargo mass capacity—not the same as internal volume.
            </p>
          </div>
          {result ? (
            <p className="text-sm text-accent">
              Container volume:{' '}
              <span className="font-semibold tabular-nums">
                {formatVol(result.containerVolumeM3)} m³
              </span>{' '}
              ({formatVol(result.containerVolumeFt3)} ft³)
            </p>
          ) : null}
        </div>
      </div>

      <div className={sectionClass}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-accent">
            Package information
          </h3>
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
                              lockOrientation: input.lockOrientation,
                              stackable: input.stackable,
                              maxStackLayers: input.maxStackLayers,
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
                    lockOrientation:
                      first?.lockOrientation ?? input.lockOrientation,
                    stackable: first?.stackable ?? input.stackable,
                    maxStackLayers:
                      first?.maxStackLayers ?? input.maxStackLayers,
                  });
                }
              }}
            />
            Multiple package types
          </label>
        </div>

        {!input.multiPackage ? (
          <div className="mt-3 space-y-3">
            <div className="grid grid-cols-[1fr_5.5rem] gap-2">
              <div>
                <label className={labelClass} htmlFor="cl-pl">
                  Length (side A)
                </label>
                <input
                  id="cl-pl"
                  className={inputClass}
                  value={input.length}
                  onChange={(e) => patch({ length: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.length} />
              </div>
              <div>
                <label className={labelClass} htmlFor="cl-pu">
                  Unit
                </label>
                <select
                  id="cl-pu"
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
                <label className={labelClass} htmlFor="cl-pw">
                  Width (side B)
                </label>
                <input
                  id="cl-pw"
                  className={inputClass}
                  value={input.width}
                  onChange={(e) => patch({ width: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.width} />
              </div>
              <div>
                <label className={labelClass} htmlFor="cl-ph">
                  Height (side C)
                </label>
                <input
                  id="cl-ph"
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
                <label className={labelClass} htmlFor="cl-wt">
                  Weight each
                </label>
                <input
                  id="cl-wt"
                  className={inputClass}
                  value={input.weight}
                  onChange={(e) => patch({ weight: e.target.value })}
                  inputMode="decimal"
                />
                <FieldError message={errors.weight} />
              </div>
              <div>
                <label className={labelClass} htmlFor="cl-wtu">
                  Unit
                </label>
                <select
                  id="cl-wtu"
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
              <label className={labelClass} htmlFor="cl-qty">
                Requested quantity
              </label>
              <input
                id="cl-qty"
                className={inputClass}
                value={input.quantity}
                onChange={(e) => patch({ quantity: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.quantity} />
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-accent">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={input.lockOrientation}
                  onChange={(e) =>
                    patch({ lockOrientation: e.target.checked })
                  }
                />
                Lock orientation (no rotate)
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={input.stackable}
                  onChange={(e) => patch({ stackable: e.target.checked })}
                />
                Stackable
              </label>
            </div>
            {input.stackable ? (
              <div>
                <label className={labelClass} htmlFor="cl-stack">
                  Max stack layers (optional)
                </label>
                <input
                  id="cl-stack"
                  className={inputClass}
                  value={input.maxStackLayers}
                  onChange={(e) =>
                    patch({ maxStackLayers: e.target.value })
                  }
                  inputMode="numeric"
                  placeholder="Unlimited"
                />
                <FieldError message={errors.maxStackLayers} />
              </div>
            ) : null}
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
                    placeholder={`SKU ${idx + 1}`}
                  />
                  <div className="flex gap-1">
                    <button
                      type="button"
                      className="rounded-lg border border-border px-2 py-1 text-xs"
                      onClick={() =>
                        patch({
                          packages: [
                            ...input.packages,
                            createDefaultPackage({
                              ...p,
                              name: `${p.name || 'Package'} (copy)`,
                            }),
                          ],
                        })
                      }
                    >
                      Duplicate
                    </button>
                    <button
                      type="button"
                      className="rounded-lg border border-border px-2 py-1 text-xs text-destructive"
                      onClick={() => {
                        if (input.packages.length <= 1) {
                          patch({
                            packages: [createDefaultPackage()],
                          });
                          return;
                        }
                        patch({
                          packages: input.packages.filter(
                            (x) => x.id !== p.id
                          ),
                        });
                      }}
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
                  />
                  <input
                    className={inputClass}
                    value={p.width}
                    onChange={(e) =>
                      updatePackage(p.id, { width: e.target.value })
                    }
                    placeholder="W"
                    inputMode="decimal"
                  />
                  <input
                    className={inputClass}
                    value={p.height}
                    onChange={(e) =>
                      updatePackage(p.id, { height: e.target.value })
                    }
                    placeholder="H"
                    inputMode="decimal"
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
                    placeholder="Wt"
                    inputMode="decimal"
                  />
                  <select
                    className={selectClass}
                    value={p.weightUnit}
                    onChange={(e) =>
                      updatePackage(p.id, {
                        weightUnit: e.target.value as WeightUnit,
                      })
                    }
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
                  />
                </div>
                <div className="mt-2 flex flex-wrap gap-3 text-xs text-accent">
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={p.lockOrientation}
                      onChange={(e) =>
                        updatePackage(p.id, {
                          lockOrientation: e.target.checked,
                        })
                      }
                    />
                    Lock orientation
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      checked={p.stackable}
                      onChange={(e) =>
                        updatePackage(p.id, {
                          stackable: e.target.checked,
                        })
                      }
                    />
                    Stackable
                  </label>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="rounded-lg border border-border bg-white px-3 py-2 text-sm"
              onClick={() =>
                patch({
                  packages: [
                    ...input.packages,
                    createDefaultPackage({
                      name: `SKU ${input.packages.length + 1}`,
                    }),
                  ],
                })
              }
            >
              Add package type
            </button>
            {(errors.length ||
              errors.width ||
              errors.height ||
              errors.weight ||
              errors.quantity) && (
              <FieldError
                message={
                  errors.length ||
                  errors.width ||
                  errors.height ||
                  errors.weight ||
                  errors.quantity
                }
              />
            )}
          </div>
        )}
      </div>

      {result ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">
              Container volume
            </h3>
            <p className="mt-2 text-2xl font-semibold tabular-nums">
              {formatVol(result.containerVolumeM3)} m³
            </p>
            <div className="mt-2">
              <Stat
                label="ft³"
                value={formatVol(result.containerVolumeFt3)}
              />
              <Stat
                label="Internals (m)"
                value={`${formatVol(result.containerLengthM)} × ${formatVol(result.containerWidthM)} × ${formatVol(result.containerHeightM)}`}
              />
            </div>
          </div>
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">
              Package capacity
            </h3>
            <p className="mt-2 text-2xl font-semibold tabular-nums">
              {result.totalLoaded} / {result.totalRequested}
            </p>
            <div className="mt-2">
              <Stat
                label="Unloaded"
                value={String(result.totalUnloaded)}
              />
              <Stat
                label="Theoretical volume cap"
                value={
                  result.theoreticalVolumeCap != null
                    ? String(result.theoreticalVolumeCap)
                    : 'n/a (multi)'
                }
              />
              {result.packages[0]?.arrangement ? (
                <>
                  <Stat
                    label="Grid L×W×H"
                    value={`${result.packages[0].arrangement.alongL} × ${result.packages[0].arrangement.alongW} × ${result.packages[0].arrangement.alongH}`}
                  />
                  <Stat
                    label="Orientation"
                    value={result.packages[0].arrangement.label}
                  />
                </>
              ) : null}
            </div>
          </div>
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">
              Utilization
            </h3>
            <p className="mt-2 text-2xl font-semibold tabular-nums">
              {result.utilizationPct != null
                ? formatPct(result.utilizationPct)
                : '—'}
            </p>
            <div className="mt-2">
              <Stat
                label="Used volume"
                value={`${formatVol(result.usedVolumeM3)} m³`}
              />
              <Stat
                label="Remaining"
                value={`${formatVol(result.remainingVolumeM3)} m³`}
              />
            </div>
          </div>
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">Payload</h3>
            <p className="mt-2 text-2xl font-semibold tabular-nums">
              {formatWeight(result.totalCargoWeightKg)} kg
            </p>
            <div className="mt-2">
              <Stat
                label="Limit"
                value={
                  result.payloadLimitKg != null
                    ? `${formatWeight(result.payloadLimitKg)} kg`
                    : '—'
                }
              />
              <Stat
                label="Remaining payload"
                value={
                  result.remainingPayloadKg != null
                    ? `${formatWeight(result.remainingPayloadKg)} kg`
                    : '—'
                }
              />
            </div>
            {result.overPayload ? (
              <p className="mt-2 text-xs text-destructive" role="alert">
                Loaded cargo weight exceeds configured payload limit.
              </p>
            ) : null}
          </div>
          {result.packages.length > 1 ? (
            <div className={`${outClass} sm:col-span-2`}>
              <h3 className="text-sm font-semibold text-accent">
                Per-package loads
              </h3>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full min-w-[24rem] text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-xs text-muted-foreground">
                      <th className="py-1 pr-2">Name</th>
                      <th className="py-1 pr-2">Loaded</th>
                      <th className="py-1 pr-2">Requested</th>
                      <th className="py-1">Vol each</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.packages.map((p) => (
                      <tr key={p.id} className="border-b border-border/50">
                        <td className="py-1 pr-2">{p.name}</td>
                        <td className="py-1 pr-2 tabular-nums">{p.loaded}</td>
                        <td className="py-1 pr-2 tabular-nums">
                          {p.requested}
                        </td>
                        <td className="py-1 tabular-nums">
                          {formatVol(p.volumeM3)} m³
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
          <p className="sm:col-span-2 text-xs text-muted-foreground">
            {result.packingNote}
          </p>
        </div>
      ) : null}
    </div>
  );
}
