'use client';

import { Button } from '@/components/ui/button';
import { formatAreaNumber, formatMoney } from './units';
import { ShapeDiagram } from './diagrams';
import {
  SHAPE_LABELS,
  type ShapeFieldErrors,
  type ShapeFields,
  type ShapeId,
  type ShapeResult,
} from './types';
import { AREA_OPTIONS, LENGTH_OPTIONS } from './units';

const labelClass =
  'mb-1 text-[12px] font-medium text-accent sm:mb-0 sm:w-28 sm:shrink-0 sm:text-right';
const inputClass =
  'h-10 min-w-0 flex-1 rounded-lg border border-border bg-white px-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-10 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  shape: ShapeId;
  fields: ShapeFields;
  errors: ShapeFieldErrors;
  result: ShapeResult | null;
  onChange: (fields: ShapeFields) => void;
  onClear: () => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive sm:ml-28" role="alert">
      {message}
    </p>
  );
}

function DimRow({
  label,
  id,
  value,
  unit,
  showUnit,
  onValue,
  onUnit,
  error,
}: {
  label: string;
  id: string;
  value: string;
  unit?: string;
  showUnit?: boolean;
  onValue: (v: string) => void;
  onUnit?: (v: string) => void;
  error?: string;
}) {
  return (
    <div>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
        <label className={labelClass} htmlFor={id}>
          {label}
        </label>
        <div className="flex min-w-0 flex-1 gap-2">
          <input
            id={id}
            className={inputClass}
            value={value}
            onChange={(e) => onValue(e.target.value)}
            aria-invalid={Boolean(error)}
          />
          {showUnit && onUnit ? (
            <select
              className={selectClass}
              value={unit}
              aria-label={`${label} unit`}
              onChange={(e) => onUnit(e.target.value)}
            >
              {LENGTH_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          ) : null}
        </div>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function ShapePanel({
  shape,
  fields,
  errors,
  result,
  onChange,
  onClear,
}: Props) {
  const set = (patch: Partial<ShapeFields>) =>
    onChange({ ...fields, ...patch });

  const dimUnit = fields.lengthUnit;

  return (
    <section className="rounded-xl border border-border bg-muted/20 p-4 sm:p-5">
      <h3 className="text-base font-semibold text-sky-800">
        {SHAPE_LABELS[shape]}
      </h3>

      <div className="mt-3 grid gap-4 lg:grid-cols-[1fr_auto]">
        <div className="space-y-2.5">
          {errors.form ? <FieldError message={errors.form} /> : null}

          {shape === 'rectangle' || shape === 'rectangleBorder' ? (
            <>
              <DimRow
                label="Length"
                id={`${shape}-len`}
                value={fields.length}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ length: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.length}
              />
              <DimRow
                label="Width"
                id={`${shape}-wid`}
                value={fields.width}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ width: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.width}
              />
            </>
          ) : null}

          {shape === 'rectangleBorder' ? (
            <DimRow
              label="Border width"
              id={`${shape}-border`}
              value={fields.border}
              unit={dimUnit}
              showUnit
              onValue={(v) => set({ border: v })}
              onUnit={(v) =>
                set({ lengthUnit: v as ShapeFields['lengthUnit'] })
              }
              error={errors.border}
            />
          ) : null}

          {shape === 'circle' ? (
            <DimRow
              label="Diameter"
              id={`${shape}-dia`}
              value={fields.diameter}
              unit={dimUnit}
              showUnit
              onValue={(v) => set({ diameter: v })}
              onUnit={(v) =>
                set({ lengthUnit: v as ShapeFields['lengthUnit'] })
              }
              error={errors.diameter}
            />
          ) : null}

          {shape === 'ring' ? (
            <>
              <DimRow
                label="Outer diameter"
                id={`${shape}-od`}
                value={fields.outerDiameter}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ outerDiameter: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.outerDiameter}
              />
              <DimRow
                label="Border width"
                id={`${shape}-border`}
                value={fields.border}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ border: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.border}
              />
            </>
          ) : null}

          {shape === 'triangleEdges' ? (
            <>
              <DimRow
                label="Edge a"
                id={`${shape}-a`}
                value={fields.edgeA}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ edgeA: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.edgeA}
              />
              <DimRow
                label="Edge b"
                id={`${shape}-b`}
                value={fields.edgeB}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ edgeB: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.edgeB}
              />
              <DimRow
                label="Edge c"
                id={`${shape}-c`}
                value={fields.edgeC}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ edgeC: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.edgeC}
              />
            </>
          ) : null}

          {shape === 'triangleBase' || shape === 'parallelogram' ? (
            <>
              <DimRow
                label="Base"
                id={`${shape}-base`}
                value={fields.base}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ base: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.base}
              />
              <DimRow
                label="Height"
                id={`${shape}-h`}
                value={fields.height}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ height: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.height}
              />
            </>
          ) : null}

          {shape === 'trapezoid' ? (
            <>
              <DimRow
                label="Base 1"
                id={`${shape}-b1`}
                value={fields.base1}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ base1: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.base1}
              />
              <DimRow
                label="Base 2"
                id={`${shape}-b2`}
                value={fields.base2}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ base2: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.base2}
              />
              <DimRow
                label="Height"
                id={`${shape}-th`}
                value={fields.height}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ height: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.height}
              />
            </>
          ) : null}

          {shape === 'sector' ? (
            <>
              <DimRow
                label="Radius"
                id={`${shape}-r`}
                value={fields.radius}
                unit={dimUnit}
                showUnit
                onValue={(v) => set({ radius: v })}
                onUnit={(v) =>
                  set({ lengthUnit: v as ShapeFields['lengthUnit'] })
                }
                error={errors.radius}
              />
              <div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
                  <label className={labelClass} htmlFor={`${shape}-ang`}>
                    Angle
                  </label>
                  <div className="flex min-w-0 flex-1 gap-2">
                    <input
                      id={`${shape}-ang`}
                      className={inputClass}
                      value={fields.angle}
                      onChange={(e) => set({ angle: e.target.value })}
                      aria-invalid={Boolean(errors.angle)}
                    />
                    <select
                      className={selectClass}
                      value={fields.angleUnit}
                      onChange={(e) =>
                        set({
                          angleUnit: e.target.value as ShapeFields['angleUnit'],
                        })
                      }
                    >
                      <option value="deg">degrees</option>
                      <option value="rad">radians</option>
                    </select>
                  </div>
                </div>
                <FieldError message={errors.angle} />
              </div>
            </>
          ) : null}

          <DimRow
            label="Quantity"
            id={`${shape}-qty`}
            value={fields.quantity}
            onValue={(v) => set({ quantity: v })}
            error={errors.quantity}
          />

          <div>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
              <label className={labelClass} htmlFor={`${shape}-price`}>
                Price (opt.)
              </label>
              <div className="flex min-w-0 flex-1 gap-2">
                <input
                  id={`${shape}-price`}
                  className={inputClass}
                  value={fields.price}
                  placeholder="0"
                  onChange={(e) => set({ price: e.target.value })}
                  aria-invalid={Boolean(errors.price)}
                />
                <select
                  className={`${selectClass} max-w-[9rem]`}
                  value={fields.priceUnit}
                  aria-label="Price unit"
                  onChange={(e) =>
                    set({ priceUnit: e.target.value as ShapeFields['priceUnit'] })
                  }
                >
                  {AREA_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>
                      per {o.symbol}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <FieldError message={errors.price} />
          </div>

          <div>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
              <label className={labelClass} htmlFor={`${shape}-runit`}>
                Result unit
              </label>
              <select
                id={`${shape}-runit`}
                className={`${selectClass} w-full sm:max-w-xs`}
                value={fields.resultUnit}
                onChange={(e) =>
                  set({
                    resultUnit: e.target.value as ShapeFields['resultUnit'],
                  })
                }
              >
                {AREA_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1 sm:ml-28">
            <Button type="button" variant="outline" onClick={onClear}>
              Clear
            </Button>
          </div>

          {result ? (
            <div className="mt-3 rounded-lg border border-border bg-white p-3 text-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {result.primaryLabel}
              </p>
              <p className="mt-0.5 text-xl font-semibold text-accent">
                {result.primaryValue}
              </p>
              <dl className="mt-2 grid gap-1 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">Per item</dt>
                  <dd className="font-medium text-accent">
                    {formatAreaNumber(result.areaPerItem)}{' '}
                    {AREA_OPTIONS.find((o) => o.id === result.resultUnit)
                      ?.symbol}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Quantity</dt>
                  <dd className="font-medium text-accent">{result.quantity}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Total ft²</dt>
                  <dd className="font-medium text-accent">
                    {formatAreaNumber(result.areaFt2)}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Total yd²</dt>
                  <dd className="font-medium text-accent">
                    {formatAreaNumber(result.areaYd2)}
                  </dd>
                </div>
                {result.estimatedCost != null ? (
                  <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">Estimated cost</dt>
                    <dd className="font-medium text-accent">
                      {formatMoney(result.estimatedCost)}
                    </dd>
                  </div>
                ) : null}
                <div className="sm:col-span-2">
                  <dt className="text-muted-foreground">Formula</dt>
                  <dd className="font-mono text-accent">{result.formula}</dd>
                </div>
              </dl>
            </div>
          ) : null}
        </div>

        <div className="flex items-start justify-center lg:pt-2">
          <ShapeDiagram shape={shape} />
        </div>
      </div>
    </section>
  );
}
