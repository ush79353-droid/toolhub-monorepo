'use client';

import {
  CATTLE_TYPES,
  PASTURE_CONDITION_OPTIONS,
  PRECIPITATION_OPTIONS,
  type CattleTypeId,
  type PastureConditionId,
  type PrecipitationZoneId,
} from './tables';
import type {
  CattlePerAcreFieldErrors,
  CattlePerAcreInput,
  CattlePerAcreResult,
  ForageMode,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: CattlePerAcreInput;
  errors: CattlePerAcreFieldErrors;
  result: CattlePerAcreResult | null;
  onChange: (input: CattlePerAcreInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CattlePerAcreForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CattlePerAcreInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Stocking-rate planning estimate from forage AUM yield and animal units.
        Not a substitute for local range advice.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="cpa-type">
            Cattle type
          </label>
          <select
            id="cpa-type"
            className={selectClass}
            value={input.cattleTypeId}
            onChange={(e) =>
              set({ cattleTypeId: e.target.value as CattleTypeId })
            }
          >
            {CATTLE_TYPES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        {input.cattleTypeId === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="cpa-au">
              Custom animal units (AU)
            </label>
            <div className={shellClass}>
              <input
                id="cpa-au"
                className={inputClass}
                inputMode="decimal"
                value={input.customAnimalUnits}
                onChange={(e) => set({ customAnimalUnits: e.target.value })}
              />
            </div>
            <FieldError message={errors.customAnimalUnits} />
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="cpa-area">
            Pasture area
          </label>
          <div className={shellClass}>
            <input
              id="cpa-area"
              className={inputClass}
              inputMode="decimal"
              value={input.pastureAcres}
              onChange={(e) => set({ pastureAcres: e.target.value })}
              aria-invalid={Boolean(errors.pastureAcres)}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              ac
            </span>
          </div>
          <FieldError message={errors.pastureAcres} />
        </div>

        <fieldset>
          <legend className={labelClass}>
            Do you know the forage production of your field?
          </legend>
          <div className="flex flex-col gap-2 text-sm text-accent">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="cpa-forage-mode"
                checked={input.forageMode === 'estimate'}
                onChange={() => set({ forageMode: 'estimate' as ForageMode })}
              />
              No, estimate it for me.
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="cpa-forage-mode"
                checked={input.forageMode === 'manual'}
                onChange={() => set({ forageMode: 'manual' as ForageMode })}
              />
              Yes, I&apos;ll enter it myself.
            </label>
          </div>
        </fieldset>

        {input.forageMode === 'estimate' ? (
          <>
            <fieldset>
              <legend className={labelClass}>Annual precipitation</legend>
              <div className="flex flex-col gap-2 text-sm text-accent">
                {PRECIPITATION_OPTIONS.map((p) => (
                  <label key={p.id} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="cpa-precip"
                      checked={input.precipitationId === p.id}
                      onChange={() =>
                        set({
                          precipitationId: p.id as PrecipitationZoneId,
                        })
                      }
                    />
                    {p.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className={labelClass}>Pasture condition</legend>
              <div className="flex flex-col gap-2 text-sm text-accent">
                {PASTURE_CONDITION_OPTIONS.map((c) => (
                  <label key={c.id} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="cpa-cond"
                      checked={input.conditionId === c.id}
                      onChange={() =>
                        set({ conditionId: c.id as PastureConditionId })
                      }
                    />
                    {c.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        ) : (
          <div>
            <label className={labelClass} htmlFor="cpa-manual-aum">
              Forage yield (AUM/ac)
            </label>
            <div className={shellClass}>
              <input
                id="cpa-manual-aum"
                className={inputClass}
                inputMode="decimal"
                value={input.manualAumPerAc}
                onChange={(e) => set({ manualAumPerAc: e.target.value })}
              />
            </div>
            <FieldError message={errors.manualAumPerAc} />
          </div>
        )}

        <div>
          <p className={labelClass}>Estimated forage yield</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className={readClass}>
              {result ? `${result.estimatedKgPerAc.toFixed(2)} kg/ac` : '—'}
            </div>
            <div className={readClass}>
              {result ? `${result.estimatedAumPerAc.toFixed(2)} AUM/ac` : '—'}
            </div>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="cpa-util">
            Utilization rate
          </label>
          <div className={shellClass}>
            <input
              id="cpa-util"
              className={inputClass}
              inputMode="decimal"
              value={input.utilizationPercent}
              onChange={(e) => set({ utilizationPercent: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              %
            </span>
          </div>
          <FieldError message={errors.utilizationPercent} />
        </div>

        <div>
          <p className={labelClass}>Monthly forage available</p>
          <div className={readClass}>
            {result
              ? `${result.monthlyForageKgPerAc.toFixed(2)} kg/ac`
              : '—'}
          </div>
        </div>

        <div>
          <p className={labelClass}>Total forage available</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className={readClass}>
              {result ? `${result.totalForageKg.toFixed(2)} kg` : '—'}
            </div>
            <div className={readClass}>
              {result ? `${result.totalForageAum.toFixed(4)} AUM` : '—'}
            </div>
          </div>
        </div>

        <div>
          <p className={labelClass}>Total cattle number</p>
          <div className={readClass}>
            {result ? result.totalCattle.toFixed(4) : '—'}
          </div>
        </div>

        <div>
          <p className={labelClass}>Cattle per area unit</p>
          <div className={readClass}>
            {result ? `${result.cattlePerAc.toFixed(4)} /ac` : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
