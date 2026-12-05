'use client';

import * as React from 'react';
import { formatOptional, formatResistance } from './calculation';
import { PiAttenuatorDiagram } from './PiAttenuatorDiagram';
import { convertDisplayedImpedance } from './units';
import {
  GUIDANCE_NOTE,
  IMPEDANCE_UNITS,
  RESISTANCE_UNITS,
  type CircuitMode,
  type ImpedanceUnit,
  type PiaFieldErrors,
  type PiAttenuatorInput,
  type PiAttenuatorResult,
  type ResistanceUnit,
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
  input: PiAttenuatorInput;
  errors: PiaFieldErrors;
  result: PiAttenuatorResult | null;
  onChange: (next: PiAttenuatorInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PiAttenuatorForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<PiAttenuatorInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">
          Circuit information
        </p>
        <div>
          <p className={labelClass}>Circuit type</p>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="pia-mode"
                checked={input.mode === 'equal'}
                onChange={() => patch({ mode: 'equal' as CircuitMode })}
              />
              Equal impedance
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="pia-mode"
                checked={input.mode === 'unequal'}
                onChange={() => patch({ mode: 'unequal' as CircuitMode })}
              />
              Unequal impedance
            </label>
          </div>
        </div>
      </div>

      <PiAttenuatorDiagram mode={input.mode} />

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="pia-att">
            Attenuation (dB)
          </label>
          <input
            id="pia-att"
            className={inputClass}
            inputMode="decimal"
            value={input.attenuationDb}
            onChange={(e) => patch({ attenuationDb: e.target.value })}
          />
          <FieldError message={errors.attenuationDb} />
        </div>

        {input.mode === 'equal' ? (
          <div>
            <label className={labelClass} htmlFor="pia-z0">
              Characteristic impedance Z₀
            </label>
            <div className="flex gap-2">
              <input
                id="pia-z0"
                className={inputClass}
                inputMode="decimal"
                value={input.z0}
                onChange={(e) => patch({ z0: e.target.value })}
              />
              <select
                className={`${selectClass} w-[5.5rem] shrink-0`}
                value={input.z0Unit}
                onChange={(e) => {
                  const next = e.target.value as ImpedanceUnit;
                  patch({
                    z0: convertDisplayedImpedance(
                      input.z0,
                      input.z0Unit,
                      next
                    ),
                    z0Unit: next,
                  });
                }}
                aria-label="Z0 unit"
              >
                {IMPEDANCE_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.z0} />
          </div>
        ) : (
          <>
            <div>
              <label className={labelClass} htmlFor="pia-zs">
                Source impedance ZS
              </label>
              <div className="flex gap-2">
                <input
                  id="pia-zs"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.sourceZ}
                  onChange={(e) => patch({ sourceZ: e.target.value })}
                />
                <select
                  className={`${selectClass} w-[5.5rem] shrink-0`}
                  value={input.sourceUnit}
                  onChange={(e) => {
                    const next = e.target.value as ImpedanceUnit;
                    patch({
                      sourceZ: convertDisplayedImpedance(
                        input.sourceZ,
                        input.sourceUnit,
                        next
                      ),
                      sourceUnit: next,
                    });
                  }}
                  aria-label="Source unit"
                >
                  {IMPEDANCE_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.sourceZ} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pia-zl">
                Load impedance ZL
              </label>
              <div className="flex gap-2">
                <input
                  id="pia-zl"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.loadZ}
                  onChange={(e) => patch({ loadZ: e.target.value })}
                />
                <select
                  className={`${selectClass} w-[5.5rem] shrink-0`}
                  value={input.loadUnit}
                  onChange={(e) => {
                    const next = e.target.value as ImpedanceUnit;
                    patch({
                      loadZ: convertDisplayedImpedance(
                        input.loadZ,
                        input.loadUnit,
                        next
                      ),
                      loadUnit: next,
                    });
                  }}
                  aria-label="Load unit"
                >
                  {IMPEDANCE_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.loadZ} />
            </div>
          </>
        )}
      </div>

      <div className={`${outClass} space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-accent">Results</p>
          <select
            className={`${selectClass} w-[5.5rem]`}
            value={input.resistanceDisplayUnit}
            onChange={(e) =>
              patch({
                resistanceDisplayUnit: e.target.value as ResistanceUnit,
              })
            }
            aria-label="Resistance display unit"
          >
            {RESISTANCE_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <p className={labelClass}>R1 · input shunt</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result
                  ? formatResistance(
                      result.r1Ohm,
                      input.resistanceDisplayUnit
                    )
                  : ''
              }
              placeholder="—"
              aria-live="polite"
            />
          </div>
          <div>
            <p className={labelClass}>R2 · series</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result
                  ? formatResistance(
                      result.r2Ohm,
                      input.resistanceDisplayUnit
                    )
                  : ''
              }
              placeholder="—"
            />
          </div>
          <div>
            <p className={labelClass}>R3 · output shunt</p>
            <input
              readOnly
              className={resultInputClass}
              value={
                result
                  ? formatResistance(
                      result.r3Ohm,
                      input.resistanceDisplayUnit
                    )
                  : ''
              }
              placeholder="—"
            />
          </div>
        </div>
        {result ? (
          <div className="grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
            <p>
              Voltage ratio K={formatOptional(result.voltageRatioK, '')} · Power
              ratio={formatOptional(result.powerRatio, '')}
            </p>
            <p>
              IL (ABCD)={formatOptional(result.insertionLossDb, 'dB')} · Zin=
              {formatOptional(result.zinOhm, 'Ω')} · Zout=
              {formatOptional(result.zoutOhm, 'Ω')}
            </p>
            <p>
              Match: input {result.inputMatchOk ? 'OK' : 'fail'} · output{' '}
              {result.outputMatchOk ? 'OK' : 'fail'}
            </p>
            {input.mode === 'equal' ? (
              <p>Symmetrical pad · R1 = R3</p>
            ) : (
              <p>
                ZS={formatOptional(result.zsOhm, 'Ω')} · ZL=
                {formatOptional(result.zlOhm, 'Ω')}
              </p>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
