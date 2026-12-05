'use client';

import type { ReactNode } from 'react';
import {
  AREA_UNITS,
  ENERGY_UNITS,
  GUIDANCE_NOTE,
  SHEAR_MODULUS_UNITS,
  SLIP_UNITS,
  type AreaUnit,
  type EarthquakeFieldErrors,
  type EarthquakeInput,
  type EarthquakeResult,
  type EnergyUnit,
  type MomentInputMode,
  type ShearModulusUnit,
  type SlipUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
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
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

interface Props {
  input: EarthquakeInput;
  errors: EarthquakeFieldErrors;
  result: EarthquakeResult | null;
  sectionOpen: {
    energy: boolean;
    compare: boolean;
    moment: boolean;
  };
  onChange: (next: EarthquakeInput) => void;
  onSectionToggle: (key: 'energy' | 'compare' | 'moment') => void;
}

export function EarthquakeForm({
  input,
  errors,
  result,
  sectionOpen,
  onChange,
  onSectionToggle,
}: Props) {
  const set = (patch: Partial<EarthquakeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Magnitude & energy"
        open={sectionOpen.energy}
        onToggle={() => onSectionToggle('energy')}
      >
        <div>
          <label className={labelClass} htmlFor="eq-mag">
            Magnitude (M)
          </label>
          <input
            id="eq-mag"
            type="text"
            inputMode="decimal"
            className={inputClass}
            placeholder="e.g. 6.0"
            value={input.magnitude}
            onChange={(e) => set({ magnitude: e.target.value })}
            aria-invalid={Boolean(errors.magnitude)}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Empirical radiated-energy relation log₁₀(E)=1.5M+4.8 (E in J). Not a
            conversion between ML and Mw.
          </p>
          <FieldError message={errors.magnitude} />
        </div>
        <div>
          <label className={labelClass} htmlFor="eq-eunit">
            Energy display unit
          </label>
          <select
            id="eq-eunit"
            className={selectClass}
            value={input.energyUnit}
            onChange={(e) =>
              set({ energyUnit: e.target.value as EnergyUnit })
            }
          >
            {ENERGY_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        {result?.energy ? (
          <div className={outClass}>
            <p className="text-xs text-muted-foreground">
              Approximate radiated energy
            </p>
            <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
              {result.energy.energyFormatted}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              ≈ {result.energy.energyJoules.toExponential(4)} J (estimate)
            </p>
          </div>
        ) : null}
      </Section>

      <Section
        title="Compare magnitudes"
        open={sectionOpen.compare}
        onToggle={() => onSectionToggle('compare')}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="eq-m1">
              Magnitude M₁
            </label>
            <input
              id="eq-m1"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.magnitude1}
              onChange={(e) => set({ magnitude1: e.target.value })}
              aria-invalid={Boolean(errors.magnitude1)}
            />
            <FieldError message={errors.magnitude1} />
          </div>
          <div>
            <label className={labelClass} htmlFor="eq-m2">
              Magnitude M₂
            </label>
            <input
              id="eq-m2"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.magnitude2}
              onChange={(e) => set({ magnitude2: e.target.value })}
              aria-invalid={Boolean(errors.magnitude2)}
            />
            <FieldError message={errors.magnitude2} />
          </div>
        </div>
        {result?.compare ? (
          <div className="space-y-2">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">ΔM = M₂ − M₁</p>
              <p className="mt-0.5 font-semibold tabular-nums text-primary">
                {Number(result.compare.deltaM.toFixed(4))}
              </p>
            </div>
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">
                Energy ratio E₂/E₁ ≈ 10^(1.5 ΔM)
              </p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
                ≈ {result.compare.energyRatioFormatted}×
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              Wave amplitude scales roughly as 10^ΔM (≈{' '}
              {result.compare.amplitudeRatioApprox.toExponential(3)}×)—not the
              same as the energy ratio.
            </p>
          </div>
        ) : null}
      </Section>

      <Section
        title="Seismic moment & Mw"
        open={sectionOpen.moment}
        onToggle={() => onSectionToggle('moment')}
      >
        <div>
          <label className={labelClass} htmlFor="eq-mmode">
            Input mode
          </label>
          <select
            id="eq-mmode"
            className={selectClass}
            value={input.momentMode}
            onChange={(e) =>
              set({ momentMode: e.target.value as MomentInputMode })
            }
          >
            <option value="components">μ · A · D components</option>
            <option value="moment">Seismic moment M₀ (N·m)</option>
          </select>
        </div>

        {input.momentMode === 'moment' ? (
          <div>
            <label className={labelClass} htmlFor="eq-m0">
              Seismic moment M₀
            </label>
            <div className="relative">
              <input
                id="eq-m0"
                type="text"
                inputMode="decimal"
                className={`${inputClass} pr-14`}
                placeholder="e.g. 3e18"
                value={input.seismicMoment}
                onChange={(e) => set({ seismicMoment: e.target.value })}
                aria-invalid={Boolean(errors.seismicMoment)}
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                N·m
              </span>
            </div>
            <FieldError message={errors.seismicMoment} />
          </div>
        ) : (
          <>
            <div>
              <label className={labelClass} htmlFor="eq-mu">
                Shear modulus μ
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6.5rem]">
                <input
                  id="eq-mu"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.shearModulus}
                  onChange={(e) => set({ shearModulus: e.target.value })}
                  aria-invalid={Boolean(errors.shearModulus)}
                />
                <select
                  className={selectClass}
                  value={input.shearModulusUnit}
                  aria-label="Shear modulus unit"
                  onChange={(e) =>
                    set({
                      shearModulusUnit: e.target.value as ShearModulusUnit,
                    })
                  }
                >
                  {SHEAR_MODULUS_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.shearModulus} />
            </div>
            <div>
              <label className={labelClass} htmlFor="eq-area">
                Rupture area A
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6.5rem]">
                <input
                  id="eq-area"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.ruptureArea}
                  onChange={(e) => set({ ruptureArea: e.target.value })}
                  aria-invalid={Boolean(errors.ruptureArea)}
                />
                <select
                  className={selectClass}
                  value={input.areaUnit}
                  aria-label="Area unit"
                  onChange={(e) =>
                    set({ areaUnit: e.target.value as AreaUnit })
                  }
                >
                  {AREA_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.ruptureArea} />
            </div>
            <div>
              <label className={labelClass} htmlFor="eq-slip">
                Average slip D
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6.5rem]">
                <input
                  id="eq-slip"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.averageSlip}
                  onChange={(e) => set({ averageSlip: e.target.value })}
                  aria-invalid={Boolean(errors.averageSlip)}
                />
                <select
                  className={selectClass}
                  value={input.slipUnit}
                  aria-label="Slip unit"
                  onChange={(e) =>
                    set({ slipUnit: e.target.value as SlipUnit })
                  }
                >
                  {SLIP_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.averageSlip} />
            </div>
          </>
        )}

        {result?.moment ? (
          <div className="space-y-2">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Seismic moment M₀</p>
              <p className="mt-0.5 font-semibold tabular-nums text-primary">
                {result.moment.momentFormatted}
              </p>
            </div>
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">
                Moment magnitude Mw = (2/3)(log₁₀ M₀ − 9.1)
              </p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
                {result.moment.mwFormatted}
              </p>
            </div>
          </div>
        ) : null}
      </Section>
    </div>
  );
}
