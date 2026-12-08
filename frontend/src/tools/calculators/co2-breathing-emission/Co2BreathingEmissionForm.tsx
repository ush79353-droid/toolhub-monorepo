'use client';

import { ACTIVITIES, ROOM_TYPES } from './presets';
import type {
  ActivityId,
  Co2BreathingEmissionFieldErrors,
  Co2BreathingEmissionInput,
  Co2BreathingEmissionResult,
  InitialRoomState,
  RoomTypeId,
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
  input: Co2BreathingEmissionInput;
  errors: Co2BreathingEmissionFieldErrors;
  result: Co2BreathingEmissionResult | null;
  onChange: (input: Co2BreathingEmissionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        {unit ? (
          <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Readout({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span className="flex-1">{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function Co2BreathingEmissionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<Co2BreathingEmissionInput>) =>
    onChange({ ...input, ...patch });

  const showCustomAch = input.roomTypeId === 'custom';

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="co2b-room">
            Room function
          </label>
          <select
            id="co2b-room"
            className={selectClass}
            value={input.roomTypeId}
            onChange={(e) =>
              set({ roomTypeId: e.target.value as RoomTypeId | '' })
            }
          >
            <option value="">Select room type</option>
            {ROOM_TYPES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {showCustomAch ? (
          <Num
            id="co2b-ach"
            label="Air changes per hour"
            value={input.customAch}
            unit="/h"
            onChange={(v) => set({ customAch: v })}
          />
        ) : null}

        <fieldset>
          <legend className={labelClass}>
            The room was previously empty / occupied?
          </legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            {(
              [
                ['empty', 'was previously empty'],
                ['occupied', 'was previously occupied'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="co2b-initial"
                  checked={input.initialState === id}
                  onChange={() =>
                    set({ initialState: id as InitialRoomState })
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <Num
          id="co2b-pop"
          label="Average room population"
          value={input.population}
          unit="people"
          onChange={(v) => set({ population: v })}
        />

        <fieldset>
          <legend className={labelClass}>
            People stay in this room to…
          </legend>
          <div className="flex flex-col gap-2 text-sm text-accent">
            {ACTIVITIES.map((a) => (
              <label key={a.id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="co2b-activity"
                  checked={input.activityId === a.id}
                  onChange={() =>
                    set({ activityId: a.id as ActivityId })
                  }
                />
                {a.name}
              </label>
            ))}
          </div>
        </fieldset>

        <Num
          id="co2b-dur"
          label="Usual stay duration"
          value={input.durationHours}
          unit="hrs"
          onChange={(v) => set({ durationHours: v })}
        />

        <Num
          id="co2b-out"
          label="Outdoor CO₂ concentration"
          value={input.outdoorPercent}
          unit="%"
          onChange={(v) => set({ outdoorPercent: v })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Room size</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Num
            id="co2b-l"
            label="Length"
            value={input.lengthM}
            unit="m"
            onChange={(v) => set({ lengthM: v })}
          />
          <Num
            id="co2b-w"
            label="Width"
            value={input.widthM}
            unit="m"
            onChange={(v) => set({ widthM: v })}
          />
        </div>
        <Readout
          label="Floor area"
          value={result ? String(result.floorAreaM2) : '—'}
          unit="m²"
        />
        <Num
          id="co2b-h"
          label="Ceiling height"
          value={input.heightM}
          unit="m"
          onChange={(v) => set({ heightM: v })}
        />
        <Readout
          label="Volume"
          value={result ? String(result.volumeM3) : '—'}
          unit="m³"
        />
      </div>

      {result ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">Results</p>
          <Readout
            label="CO₂ concentration (min–max)"
            value={`${result.concentrationMinPercent} – ${result.concentrationMaxPercent}`}
            unit="%"
          />
          <Readout
            label="CO₂ concentration (min–max)"
            value={`${result.concentrationMinPpm} – ${result.concentrationMaxPpm}`}
            unit="ppm"
          />
          <Readout
            label="Air changes per hour"
            value={String(result.ach)}
            unit="/h"
          />
          <p className="text-sm text-accent">{result.interpretation}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : null}

      <FieldError message={errors.form} />
    </div>
  );
}
