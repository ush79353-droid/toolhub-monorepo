'use client';

import * as React from 'react';
import {
  formatDelay,
  formatOptional,
  formatSpeed,
  getMaterialVelocityFactor,
} from './calculation';
import { convertDisplayedDistance } from './units';
import {
  DISTANCE_UNITS,
  GUIDANCE_NOTE,
  MATERIAL_OPTIONS,
  SPEED_UNITS,
  TIME_UNITS,
  type DielectricMaterial,
  type DistanceUnit,
  type PdFieldErrors,
  type PropagationDelayInput,
  type PropagationDelayResult,
  type SpeedUnit,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm text-primary outline-none';

interface Props {
  input: PropagationDelayInput;
  errors: PdFieldErrors;
  result: PropagationDelayResult | null;
  onChange: (next: PropagationDelayInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PropagationDelayForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<PropagationDelayInput>) =>
    onChange({ ...input, ...partial });

  const setMaterial = (material: DielectricMaterial) => {
    const preset = getMaterialVelocityFactor(material);
    if (preset == null) {
      patch({ material });
      return;
    }
    patch({
      material,
      velocityFactor: String(preset),
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="pd-dist">
            Distance between routers
          </label>
          <div className="flex gap-2">
            <input
              id="pd-dist"
              className={inputClass}
              inputMode="decimal"
              value={input.distance}
              onChange={(e) => patch({ distance: e.target.value })}
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.distanceUnit}
              onChange={(e) => {
                const next = e.target.value as DistanceUnit;
                patch({
                  distance: convertDisplayedDistance(
                    input.distance,
                    input.distanceUnit,
                    next
                  ),
                  distanceUnit: next,
                });
              }}
              aria-label="Distance unit"
            >
              {DISTANCE_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.distance} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pd-mat">
            Dielectric material
          </label>
          <select
            id="pd-mat"
            className={`${selectClass} w-full`}
            value={input.material}
            onChange={(e) =>
              setMaterial(e.target.value as DielectricMaterial)
            }
          >
            {MATERIAL_OPTIONS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Typical VF presets—override below for manufacturer data.
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="pd-vf">
            Velocity factor
          </label>
          <input
            id="pd-vf"
            className={inputClass}
            inputMode="decimal"
            value={input.velocityFactor}
            onChange={(e) => {
              const vf = e.target.value;
              const n = Number(vf.trim());
              const known = (
                [
                  'vacuum',
                  'air',
                  'pe',
                  'pvc',
                  'ptfe',
                  'foam_pe',
                  'solid_pe',
                  'fr4',
                ] as const
              ).find((key) => {
                const p = getMaterialVelocityFactor(key);
                return (
                  p != null && Number.isFinite(n) && Math.abs(p - n) < 1e-9
                );
              });
              patch({
                velocityFactor: vf,
                material: known ?? 'custom',
              });
            }}
          />
          <FieldError message={errors.velocityFactor} />
          <p className="mt-1 text-[11px] text-muted-foreground">
            VF = v / c · require 0 &lt; VF ≤ 1
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="pd-speed">
            Propagation speed
          </label>
          <div className="flex gap-2">
            <input
              id="pd-speed"
              readOnly
              className={resultInputClass}
              value={
                result
                  ? formatSpeed(result.speedMps, input.speedDisplayUnit)
                  : ''
              }
              placeholder="—"
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.speedDisplayUnit}
              onChange={(e) =>
                patch({ speedDisplayUnit: e.target.value as SpeedUnit })
              }
              aria-label="Speed unit"
            >
              {SPEED_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-accent">
            Propagation delay
          </p>
          <select
            className={`${selectClass} w-[5.5rem]`}
            value={input.delayDisplayUnit}
            onChange={(e) =>
              patch({
                delayDisplayUnit: e.target.value as TimeUnit | 'auto',
              })
            }
            aria-label="Delay unit"
          >
            <option value="auto">Auto</option>
            {TIME_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <input
          readOnly
          className={resultInputClass}
          value={
            result
              ? formatDelay(result.delayS, input.delayDisplayUnit)
              : ''
          }
          placeholder="—"
          aria-live="polite"
        />
        {result ? (
          <div className="grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
            <p>d = {formatOptional(result.distanceM, 'm')}</p>
            <p>VF = {formatOptional(result.velocityFactor, '')}</p>
            <p>v = {formatOptional(result.speedMps, 'm/s')}</p>
            <p>
              Also: {formatDelay(result.delayS, 'ns')} ·{' '}
              {formatDelay(result.delayS, 'ps')}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
