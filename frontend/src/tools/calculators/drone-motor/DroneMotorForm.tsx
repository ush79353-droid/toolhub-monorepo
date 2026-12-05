'use client';

import type { ReactNode } from 'react';
import {
  GUIDANCE_NOTE,
  WEIGHT_UNITS,
  type DmFieldErrors,
  type DroneMotorInput,
  type DroneMotorResult,
  type WeightUnit,
} from './types';
import { convertGramsToUnit, convertWeightToGrams } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: DroneMotorInput;
  errors: DmFieldErrors;
  result: DroneMotorResult | null;
  onChange: (next: DroneMotorInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Accordion({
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
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent sm:px-4"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-xs transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open ? (
        <div className="space-y-3.5 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function WeightField({
  id,
  label,
  value,
  unit,
  onValue,
  onUnit,
  error,
  readOnly,
}: {
  id: string;
  label: string;
  value: string;
  unit: WeightUnit;
  onValue: (v: string) => void;
  onUnit: (u: WeightUnit) => void;
  error?: string;
  readOnly?: boolean;
}) {
  return (
    <div className={readOnly ? outClass : sectionClass}>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="grid grid-cols-[1fr_auto] items-center gap-2">
        <input
          id={id}
          className={readOnly ? resultInputClass : inputClass}
          value={value}
          onChange={(e) => onValue(e.target.value)}
          inputMode="decimal"
          readOnly={readOnly}
          disabled={readOnly}
        />
        <select
          className={selectClass}
          value={unit}
          onChange={(e) => onUnit(e.target.value as WeightUnit)}
          aria-label={`${label} unit`}
        >
          {WEIGHT_UNITS.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function switchUnitValue(
  raw: string,
  from: WeightUnit,
  to: WeightUnit
): string {
  if (from === to) return raw;
  const n = Number(raw.trim().replace(/,/g, ''));
  if (!Number.isFinite(n)) return raw;
  const g = convertWeightToGrams(n, from);
  const v = convertGramsToUnit(g, to);
  return String(Number(v.toPrecision(8)));
}

export function DroneMotorForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<DroneMotorInput>) =>
    onChange({ ...input, ...partial });

  const setWeightUnit = (
    field: 'drone' | 'battery' | 'equipment',
    next: WeightUnit
  ) => {
    if (field === 'drone') {
      patch({
        droneUnit: next,
        droneWeight: switchUnitValue(
          input.droneWeight,
          input.droneUnit,
          next
        ),
      });
    } else if (field === 'battery') {
      patch({
        batteryUnit: next,
        batteryWeight: switchUnitValue(
          input.batteryWeight,
          input.batteryUnit,
          next
        ),
      });
    } else {
      patch({
        equipmentUnit: next,
        equipmentWeight: switchUnitValue(
          input.equipmentWeight,
          input.equipmentUnit,
          next
        ),
      });
    }
  };

  const totalDisplay =
    result != null
      ? String(
          Number(
            convertGramsToUnit(result.totalWeightG, input.totalUnit).toPrecision(
              8
            )
          )
        )
      : '';

  const totalThrustDisplay =
    result != null
      ? String(
          Number(
            convertGramsToUnit(
              result.totalThrustG,
              input.thrustUnit
            ).toPrecision(8)
          )
        )
      : '';

  const perMotorDisplay =
    result != null
      ? String(
          Number(
            convertGramsToUnit(
              result.thrustPerMotorG,
              input.thrustUnit
            ).toPrecision(8)
          )
        )
      : '';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <Accordion
        title="Weight"
        open={input.weightOpen}
        onToggle={() => patch({ weightOpen: !input.weightOpen })}
      >
        <WeightField
          id="dm-drone"
          label="Drone weight"
          value={input.droneWeight}
          unit={input.droneUnit}
          onValue={(droneWeight) => patch({ droneWeight })}
          onUnit={(u) => setWeightUnit('drone', u)}
          error={errors.droneWeight}
        />
        <WeightField
          id="dm-batt"
          label="Battery weight"
          value={input.batteryWeight}
          unit={input.batteryUnit}
          onValue={(batteryWeight) => patch({ batteryWeight })}
          onUnit={(u) => setWeightUnit('battery', u)}
          error={errors.batteryWeight}
        />
        <WeightField
          id="dm-eq"
          label="Equipment weight"
          value={input.equipmentWeight}
          unit={input.equipmentUnit}
          onValue={(equipmentWeight) => patch({ equipmentWeight })}
          onUnit={(u) => setWeightUnit('equipment', u)}
          error={errors.equipmentWeight}
        />
        <WeightField
          id="dm-total"
          label="Total weight"
          value={totalDisplay}
          unit={input.totalUnit}
          onValue={() => undefined}
          onUnit={(totalUnit) => patch({ totalUnit })}
          readOnly
        />
      </Accordion>

      <Accordion
        title="Thrust"
        open={input.thrustOpen}
        onToggle={() => patch({ thrustOpen: !input.thrustOpen })}
      >
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="dm-ratio">
            Power-to-weight ratio
          </label>
          <div className="grid grid-cols-[1fr_auto] items-center gap-2">
            <input
              id="dm-ratio"
              className={inputClass}
              value={input.thrustRatio}
              onChange={(e) => patch({ thrustRatio: e.target.value })}
              inputMode="decimal"
            />
            <span className="text-sm text-muted-foreground">:1</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Desired total thrust relative to total weight (e.g. 2 → 2:1).
          </p>
          <FieldError message={errors.thrustRatio} />
        </div>

        <div className={sectionClass}>
          <label className={labelClass} htmlFor="dm-motors">
            Number of motors
          </label>
          <input
            id="dm-motors"
            className={inputClass}
            value={input.motorCount}
            onChange={(e) => patch({ motorCount: e.target.value })}
            inputMode="numeric"
          />
          <FieldError message={errors.motorCount} />
        </div>

        <WeightField
          id="dm-tthrust"
          label="Total thrust"
          value={totalThrustDisplay}
          unit={input.thrustUnit}
          onValue={() => undefined}
          onUnit={(thrustUnit) => patch({ thrustUnit })}
          readOnly
        />
        <WeightField
          id="dm-pmotor"
          label="Thrust per motor"
          value={perMotorDisplay}
          unit={input.thrustUnit}
          onValue={() => undefined}
          onUnit={(thrustUnit) => patch({ thrustUnit })}
          readOnly
        />
      </Accordion>
    </div>
  );
}
