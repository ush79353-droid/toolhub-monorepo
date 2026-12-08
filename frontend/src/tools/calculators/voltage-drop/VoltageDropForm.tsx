'use client';

import { Button } from '@/components/ui/button';
import { estimatedWireOptions } from './awg-reference';
import { NEC_WIRE_SIZES } from './nec-table9';
import {
  MODE_LABEL,
  type CalcMode,
  type DistanceUnit,
  type ImpedanceUnit,
  type Phase,
  type VoltageDropFieldErrors,
  type VoltageDropInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;

const EST_SIZES = estimatedWireOptions();

interface Props {
  input: VoltageDropInput;
  errors: VoltageDropFieldErrors;
  onChange: (next: VoltageDropInput) => void;
  onClear: () => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function VoltageDropForm({
  input,
  errors,
  onChange,
  onClear,
}: Props) {
  const set = (patch: Partial<VoltageDropInput>) =>
    onChange({ ...input, ...patch });

  const setMode = (mode: CalcMode) => {
    const next: VoltageDropInput = { ...input, mode };
    if (mode === 'nec' && !NEC_WIRE_SIZES.some((s) => s.id === input.wireSize)) {
      next.wireSize = '3';
    }
    if (mode === 'estimated' && Number.isNaN(Number(input.wireSize))) {
      next.wireSize = '3';
    }
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-sky-200/80 bg-sky-50/80 px-3.5 py-3 text-xs leading-relaxed text-sky-950/90">
        Modify the values and click Calculate (or change a field) to use.
      </div>

      <div
        className="grid grid-cols-3 gap-1 rounded-lg border border-border bg-muted/30 p-1"
        role="tablist"
        aria-label="Calculation mode"
      >
        {(['nec', 'estimated', 'other'] as const).map((mode) => {
          const active = input.mode === mode;
          return (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={active}
              className={`h-10 rounded-md px-1 text-[11px] font-medium leading-tight transition-colors sm:text-xs ${
                active
                  ? 'bg-white text-accent shadow-sm'
                  : 'text-muted-foreground hover:text-accent'
              }`}
              onClick={() => setMode(mode)}
            >
              {MODE_LABEL[mode]}
            </button>
          );
        })}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {input.mode === 'estimated' ? (
        <p className="text-xs text-muted-foreground">
          Estimated resistance uses IEC 60228 resistivity and ASTM B258 area
          (reactance set to 0). For NEC impedance tables, use the NEC data tab.
        </p>
      ) : null}

      {input.mode !== 'other' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="vd-material">
              Wire material
            </label>
            <select
              id="vd-material"
              className={selectClass}
              value={input.material}
              onChange={(e) =>
                set({
                  material: e.target.value as VoltageDropInput['material'],
                })
              }
            >
              <option value="copper">Copper</option>
              <option value="aluminum">Aluminum</option>
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="vd-size">
              Wire size
            </label>
            <select
              id="vd-size"
              className={selectClass}
              value={input.wireSize}
              aria-invalid={Boolean(errors.wireSize)}
              onChange={(e) => set({ wireSize: e.target.value })}
            >
              {(input.mode === 'nec' ? NEC_WIRE_SIZES : EST_SIZES).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
            <FieldError message={errors.wireSize} />
          </div>
        </div>
      ) : (
        <div>
          <label className={labelClass} htmlFor="vd-desc">
            Description
          </label>
          <input
            id="vd-desc"
            className={inputClass}
            value={input.customDescription}
            onChange={(e) => set({ customDescription: e.target.value })}
            placeholder="Manufacturer / standard"
          />
        </div>
      )}

      {input.mode === 'nec' ? (
        <div>
          <label className={labelClass} htmlFor="vd-conduit">
            Material of conduit
          </label>
          <select
            id="vd-conduit"
            className={selectClass}
            value={input.conduit}
            onChange={(e) =>
              set({ conduit: e.target.value as VoltageDropInput['conduit'] })
            }
          >
            <option value="steel">Steel</option>
            <option value="pvc">PVC</option>
            <option value="aluminum">Aluminum conduit</option>
          </select>
        </div>
      ) : null}

      {input.mode === 'estimated' ? (
        <div>
          <label className={labelClass} htmlFor="vd-temp">
            Operating temperature (°C)
          </label>
          <input
            id="vd-temp"
            className={inputClass}
            value={input.temperatureC}
            onChange={(e) => set({ temperatureC: e.target.value })}
            aria-invalid={Boolean(errors.temperatureC)}
          />
          <FieldError message={errors.temperatureC} />
        </div>
      ) : null}

      {input.mode === 'other' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="vd-r">
              Resistance
            </label>
            <input
              id="vd-r"
              className={inputClass}
              value={input.customResistance}
              onChange={(e) => set({ customResistance: e.target.value })}
              aria-invalid={Boolean(errors.customResistance)}
            />
            <FieldError message={errors.customResistance} />
          </div>
          <div>
            <label className={labelClass} htmlFor="vd-x">
              Reactance
            </label>
            <input
              id="vd-x"
              className={inputClass}
              value={input.customReactance}
              onChange={(e) => set({ customReactance: e.target.value })}
              aria-invalid={Boolean(errors.customReactance)}
            />
            <FieldError message={errors.customReactance} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="vd-zunit">
              Impedance unit
            </label>
            <select
              id="vd-zunit"
              className={selectClass}
              value={input.impedanceUnit}
              onChange={(e) =>
                set({ impedanceUnit: e.target.value as ImpedanceUnit })
              }
            >
              <option value="ohm_1000ft">Ω / 1,000 ft</option>
              <option value="ohm_km">Ω / km</option>
              <option value="ohm_m">Ω / m</option>
            </select>
          </div>
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="vd-phase">
            Phase
          </label>
          <select
            id="vd-phase"
            className={selectClass}
            value={input.phase}
            onChange={(e) => set({ phase: e.target.value as Phase })}
          >
            <option value="single">AC single phase</option>
            <option value="three">AC three phase</option>
            <option value="dc">DC</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="vd-v">
            Voltage
          </label>
          <input
            id="vd-v"
            className={inputClass}
            value={input.voltage}
            onChange={(e) => set({ voltage: e.target.value })}
            aria-invalid={Boolean(errors.voltage)}
          />
          <FieldError message={errors.voltage} />
        </div>
      </div>

      {input.phase !== 'dc' ? (
        <div>
          <label className={labelClass} htmlFor="vd-pf">
            Power factor (PF)
          </label>
          <input
            id="vd-pf"
            className={inputClass}
            value={input.powerFactor}
            onChange={(e) => set({ powerFactor: e.target.value })}
            aria-invalid={Boolean(errors.powerFactor)}
          />
          <FieldError message={errors.powerFactor} />
        </div>
      ) : null}

      {input.mode !== 'estimated' ? (
        <div>
          <label className={labelClass} htmlFor="vd-sets">
            Number of conductors
          </label>
          <select
            id="vd-sets"
            className={selectClass}
            value={input.conductorSets}
            onChange={(e) => set({ conductorSets: e.target.value })}
          >
            <option value="1">Single set of conductors</option>
            <option value="2">Two sets of conductors</option>
            <option value="3">Three sets of conductors</option>
            <option value="4">Four sets of conductors</option>
            <option value="5">Five sets of conductors</option>
          </select>
        </div>
      ) : null}

      <div className="grid gap-3 sm:grid-cols-[1fr_8rem]">
        <div>
          <label className={labelClass} htmlFor="vd-dist">
            Distance (one-way)
          </label>
          <input
            id="vd-dist"
            className={inputClass}
            value={input.distance}
            onChange={(e) => set({ distance: e.target.value })}
            aria-invalid={Boolean(errors.distance)}
          />
          <FieldError message={errors.distance} />
        </div>
        <div>
          <label className={labelClass} htmlFor="vd-dunit">
            Unit
          </label>
          <select
            id="vd-dunit"
            className={selectClass}
            value={input.distanceUnit}
            onChange={(e) =>
              set({ distanceUnit: e.target.value as DistanceUnit })
            }
          >
            <option value="m">Meters</option>
            <option value="ft">Feet</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="vd-i">
          Load current (A)
        </label>
        <input
          id="vd-i"
          className={inputClass}
          value={input.loadCurrent}
          onChange={(e) => set({ loadCurrent: e.target.value })}
          aria-invalid={Boolean(errors.loadCurrent)}
        />
        <FieldError message={errors.loadCurrent} />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={onClear}>
          Clear
        </Button>
      </div>
    </div>
  );
}
