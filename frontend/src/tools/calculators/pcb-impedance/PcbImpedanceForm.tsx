'use client';

import * as React from 'react';
import { formatDimless, formatOhm } from './calculation';
import { PcbGeometryDiagram } from './PcbGeometryDiagram';
import { fieldsForConductor } from './validation';
import { convertDisplayedLength } from './units';
import {
  CONDUCTOR_OPTIONS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  type LengthUnit,
  type PcbConductor,
  type PcbFieldErrors,
  type PcbImpedanceInput,
  type PcbImpedanceResult,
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
  input: PcbImpedanceInput;
  errors: PcbFieldErrors;
  result: PcbImpedanceResult | null;
  onChange: (next: PcbImpedanceInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function LengthField({
  id,
  label,
  value,
  unit,
  error,
  onValue,
  onUnit,
}: {
  id: string;
  label: string;
  value: string;
  unit: LengthUnit;
  error?: string;
  onValue: (v: string) => void;
  onUnit: (u: LengthUnit) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onValue(e.target.value)}
        />
        <select
          className={`${selectClass} w-[5.5rem] shrink-0`}
          value={unit}
          onChange={(e) => onUnit(e.target.value as LengthUnit)}
          aria-label={`${label} unit`}
        >
          {LENGTH_UNITS.map((u) => (
            <option key={u.value} value={u.value}>
              {u.label}
            </option>
          ))}
        </select>
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function PcbImpedanceForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<PcbImpedanceInput>) =>
    onChange({ ...input, ...partial });
  const fields = fieldsForConductor(input.conductor);

  const changeUnit = (
    field: 't' | 'w' | 'h' | 's' | 'h2',
    unitKey: 'tUnit' | 'wUnit' | 'hUnit' | 'sUnit' | 'h2Unit',
    next: LengthUnit
  ) => {
    const prev = input[unitKey];
    patch({
      [field]: convertDisplayedLength(input[field], prev, next),
      [unitKey]: next,
    } as Partial<PcbImpedanceInput>);
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="pcb-cond">
          Select PCB conductor
        </label>
        <select
          id="pcb-cond"
          className={`${selectClass} w-full`}
          value={input.conductor}
          onChange={(e) =>
            patch({ conductor: e.target.value as PcbConductor })
          }
        >
          {CONDUCTOR_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <PcbGeometryDiagram conductor={input.conductor} />

      <div className={`${sectionClass} space-y-3`}>
        <LengthField
          id="pcb-t"
          label={fields.tLabel}
          value={input.t}
          unit={input.tUnit}
          error={errors.t}
          onValue={(v) => patch({ t: v })}
          onUnit={(u) => changeUnit('t', 'tUnit', u)}
        />
        {fields.needW ? (
          <LengthField
            id="pcb-w"
            label="Width (W)"
            value={input.w}
            unit={input.wUnit}
            error={errors.w}
            onValue={(v) => patch({ w: v })}
            onUnit={(u) => changeUnit('w', 'wUnit', u)}
          />
        ) : null}
        <LengthField
          id="pcb-h"
          label={
            input.conductor.includes('stripline') &&
            input.conductor !== 'asymmetric-stripline'
              ? 'Half plane spacing (H)'
              : input.conductor === 'asymmetric-stripline'
                ? 'Top ground distance (H)'
                : input.conductor === 'wire-microstrip'
                  ? 'Height to ground (H)'
                  : 'Substrate height (H)'
          }
          value={input.h}
          unit={input.hUnit}
          error={errors.h}
          onValue={(v) => patch({ h: v })}
          onUnit={(u) => changeUnit('h', 'hUnit', u)}
        />
        {fields.needS ? (
          <LengthField
            id="pcb-s"
            label="Spacing (S)"
            value={input.s}
            unit={input.sUnit}
            error={errors.s}
            onValue={(v) => patch({ s: v })}
            onUnit={(u) => changeUnit('s', 'sUnit', u)}
          />
        ) : null}
        {fields.needH2 ? (
          <LengthField
            id="pcb-h2"
            label={
              input.conductor === 'asymmetric-stripline'
                ? 'Bottom ground distance (H2)'
                : 'Cover dielectric (H2)'
            }
            value={input.h2}
            unit={input.h2Unit}
            error={errors.h2}
            onValue={(v) => patch({ h2: v })}
            onUnit={(u) => changeUnit('h2', 'h2Unit', u)}
          />
        ) : null}
        <div>
          <label className={labelClass} htmlFor="pcb-er">
            Substrate dielectric constant (εr)
          </label>
          <input
            id="pcb-er"
            className={inputClass}
            inputMode="decimal"
            value={input.er}
            onChange={(e) => patch({ er: e.target.value })}
          />
          <FieldError message={errors.er} />
        </div>
        {input.conductor !== 'wire-microstrip' ? (
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.useEffectiveWidth}
              onChange={(e) =>
                patch({ useEffectiveWidth: e.target.checked })
              }
            />
            Show effective signal width
          </label>
        ) : null}
      </div>

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Results</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className={labelClass}>Effective dielectric (εeff)</p>
            <input
              readOnly
              className={resultInputClass}
              value={formatDimless(result?.eEff ?? null)}
            />
          </div>
          <div>
            <p className={labelClass}>Impedance Z₀</p>
            <input
              readOnly
              className={resultInputClass}
              value={formatOhm(result?.z0Ohm ?? null)}
              aria-live="polite"
            />
          </div>
          {result?.weffMm != null && input.useEffectiveWidth ? (
            <div>
              <p className={labelClass}>Effective width Weff</p>
              <input
                readOnly
                className={resultInputClass}
                value={`${formatDimless(result.weffMm)} mm`}
              />
            </div>
          ) : null}
          {result?.whRatio != null ? (
            <div>
              <p className={labelClass}>W/H (eff)</p>
              <input
                readOnly
                className={resultInputClass}
                value={formatDimless(result.whRatio)}
              />
            </div>
          ) : null}
          {result?.zOddOhm != null ? (
            <div>
              <p className={labelClass}>Odd-mode Zodd</p>
              <input
                readOnly
                className={resultInputClass}
                value={formatOhm(result.zOddOhm)}
              />
            </div>
          ) : null}
          {result?.zEvenOhm != null ? (
            <div>
              <p className={labelClass}>Even-mode Zeven</p>
              <input
                readOnly
                className={resultInputClass}
                value={formatOhm(result.zEvenOhm)}
              />
            </div>
          ) : null}
          {result?.zDiffOhm != null ? (
            <div>
              <p className={labelClass}>Differential ≈ 2·Zodd</p>
              <input
                readOnly
                className={resultInputClass}
                value={formatOhm(result.zDiffOhm)}
              />
            </div>
          ) : null}
          {result?.zCommonOhm != null ? (
            <div>
              <p className={labelClass}>Common ≈ Zeven/2</p>
              <input
                readOnly
                className={resultInputClass}
                value={formatOhm(result.zCommonOhm)}
              />
            </div>
          ) : null}
        </div>
        {result ? (
          <p className="mt-3 text-xs text-muted-foreground">{result.modelLabel}</p>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid geometry to calculate impedance.
          </p>
        )}
      </div>
    </div>
  );
}
