'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import type {
  CycleFieldErrors,
  CycleInput,
  CycleResult,
  CycleSettings,
  HourCycle,
  LengthFieldErrors,
  LengthInput,
  LengthResult,
  Meridiem,
  SleepMode,
} from './types';
import { validateSettingsDraft } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const btnGreen =
  'bg-emerald-600 text-white hover:bg-emerald-700';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function ModeRadios({
  name,
  mode,
  onChange,
}: {
  name: string;
  mode: SleepMode;
  onChange: (mode: SleepMode) => void;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="sr-only">Calculation mode</legend>
      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="radio"
          name={name}
          checked={mode === 'wake'}
          onChange={() => onChange('wake')}
        />
        I want to wake up at
      </label>
      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="radio"
          name={name}
          checked={mode === 'bedtime'}
          onChange={() => onChange('bedtime')}
        />
        go to bed at
      </label>
    </fieldset>
  );
}

function TimeRow({
  id,
  clock,
  hourCycle,
  errors,
  onClock,
  onHourCycle,
}: {
  id: string;
  clock: CycleInput['clock'];
  hourCycle: HourCycle;
  errors: { hour?: string; minute?: string };
  onClock: (patch: Partial<CycleInput['clock']>) => void;
  onHourCycle: (cycle: HourCycle) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      <div>
        <label className={labelClass} htmlFor={`${id}-hour`}>
          Hour
        </label>
        <input
          id={`${id}-hour`}
          className={inputClass}
          inputMode="numeric"
          value={clock.hour}
          placeholder="6"
          onChange={(e) => onClock({ hour: e.target.value })}
          aria-invalid={Boolean(errors.hour)}
        />
        <FieldError message={errors.hour} />
      </div>
      <div>
        <label className={labelClass} htmlFor={`${id}-min`}>
          Minute
        </label>
        <input
          id={`${id}-min`}
          className={inputClass}
          inputMode="numeric"
          value={clock.minute}
          placeholder="00"
          onChange={(e) => onClock({ minute: e.target.value })}
          aria-invalid={Boolean(errors.minute)}
        />
        <FieldError message={errors.minute} />
      </div>
      <div>
        <label className={labelClass} htmlFor={`${id}-mer`}>
          AM/PM
        </label>
        <select
          id={`${id}-mer`}
          className={selectClass}
          value={clock.meridiem}
          onChange={(e) => onClock({ meridiem: e.target.value as Meridiem })}
        >
          <option value="AM">AM</option>
          <option value="PM">PM</option>
        </select>
      </div>
      <div>
        <label className={labelClass} htmlFor={`${id}-fmt`}>
          Format
        </label>
        <select
          id={`${id}-fmt`}
          className={selectClass}
          value={hourCycle}
          onChange={(e) => onHourCycle(e.target.value as HourCycle)}
        >
          <option value="h12">12h</option>
          <option value="h23">24h</option>
        </select>
      </div>
    </div>
  );
}

function CycleResults({
  result,
  hourCycle,
}: {
  result: CycleResult;
  hourCycle: HourCycle;
}) {
  return (
    <div
      className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4"
      aria-live="polite"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {result.title}
      </p>
      <ul className="mt-3 space-y-2 text-sm text-accent">
        {result.suggestions.map((s) => {
          const time = hourCycle === 'h12' ? s.timeLabel12 : s.timeLabel24;
          const day =
            s.dayDelta === 0
              ? ''
              : s.dayDelta < 0
                ? ' · previous day'
                : ' · next day';
          return (
            <li
              key={s.cycles}
              className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/60 pb-2 last:border-0 last:pb-0"
            >
              <span className="font-semibold tabular-nums">
                {time}
                {day}
              </span>
              <span className="text-xs text-muted-foreground">
                {s.cycles} cycle{s.cycles === 1 ? '' : 's'} · {s.sleepLabel}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">{result.settingsNote}</p>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Sleep cycles vary between individuals. These results are estimates based
        on your selected cycle duration and sleep latency.
      </p>
    </div>
  );
}

function LengthResults({
  result,
  hourCycle,
}: {
  result: LengthResult;
  hourCycle: HourCycle;
}) {
  const value =
    hourCycle === 'h12' ? result.primaryValue12 : result.primaryValue24;
  return (
    <div
      className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4"
      aria-live="polite"
    >
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {result.primaryLabel}
      </p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
        {value}
      </p>
      <dl className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Sleep duration</dt>
          <dd className="font-medium text-accent">{result.durationLabel}</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Day</dt>
          <dd className="font-medium text-accent">{result.dayLabel}</dd>
        </div>
      </dl>
    </div>
  );
}

interface Props {
  cycleInput: CycleInput;
  cycleErrors: CycleFieldErrors;
  cycleResult: CycleResult | null;
  settings: CycleSettings;
  lengthInput: LengthInput;
  lengthErrors: LengthFieldErrors;
  lengthResult: LengthResult | null;
  onCycleChange: (next: CycleInput) => void;
  onLengthChange: (next: LengthInput) => void;
  onSettingsSave: (next: CycleSettings) => void;
  onCycleCalculate: () => void;
  onCycleClear: () => void;
  onLengthCalculate: () => void;
  onLengthClear: () => void;
}

export function SleepForm({
  cycleInput,
  cycleErrors,
  cycleResult,
  settings,
  lengthInput,
  lengthErrors,
  lengthResult,
  onCycleChange,
  onLengthChange,
  onSettingsSave,
  onCycleCalculate,
  onCycleClear,
  onLengthCalculate,
  onLengthClear,
}: Props) {
  const [settingsOpen, setSettingsOpen] = React.useState(false);
  const [draft, setDraft] = React.useState({
    cycleLengthMinutes: String(settings.cycleLengthMinutes),
    latencyMinutes: String(settings.latencyMinutes),
    minCycles: String(settings.minCycles),
    maxCycles: String(settings.maxCycles),
  });
  const [settingsError, setSettingsError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!settingsOpen) {
      setDraft({
        cycleLengthMinutes: String(settings.cycleLengthMinutes),
        latencyMinutes: String(settings.latencyMinutes),
        minCycles: String(settings.minCycles),
        maxCycles: String(settings.maxCycles),
      });
      setSettingsError(null);
    }
  }, [settings, settingsOpen]);

  const setCycle = (patch: Partial<CycleInput>) =>
    onCycleChange({ ...cycleInput, ...patch });
  const setLength = (patch: Partial<LengthInput>) =>
    onLengthChange({ ...lengthInput, ...patch });

  const saveSettings = () => {
    const validated = validateSettingsDraft(draft);
    if (validated.errors || !validated.settings) {
      setSettingsError(validated.errors);
      return;
    }
    onSettingsSave(validated.settings);
    setSettingsOpen(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="mb-3 text-base font-semibold text-accent">
          Sleep Cycle Calculator
        </h2>
        <div className={panelClass}>
          <ModeRadios
            name="sleep-cycle-mode"
            mode={cycleInput.mode}
            onChange={(mode) => setCycle({ mode })}
          />
          <TimeRow
            id="cycle"
            clock={cycleInput.clock}
            hourCycle={cycleInput.hourCycle}
            errors={cycleErrors}
            onClock={(patch) =>
              setCycle({ clock: { ...cycleInput.clock, ...patch } })
            }
            onHourCycle={(hourCycle) => setCycle({ hourCycle })}
          />
          <FieldError message={cycleErrors.form} />
          <FieldError message={cycleErrors.settings} />

          {settingsOpen ? (
            <div className="space-y-3 rounded-lg border border-sky-200 bg-sky-50/80 p-3">
              <p className="text-sm font-medium text-accent">Settings</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="set-cycle">
                    Sleep cycle length (minutes)
                  </label>
                  <input
                    id="set-cycle"
                    className={inputClass}
                    inputMode="numeric"
                    value={draft.cycleLengthMinutes}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        cycleLengthMinutes: e.target.value,
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="set-latency">
                    Time to fall asleep (minutes)
                  </label>
                  <input
                    id="set-latency"
                    className={inputClass}
                    inputMode="numeric"
                    value={draft.latencyMinutes}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        latencyMinutes: e.target.value,
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="set-min">
                    Min cycles
                  </label>
                  <input
                    id="set-min"
                    className={inputClass}
                    inputMode="numeric"
                    value={draft.minCycles}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, minCycles: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="set-max">
                    Max cycles
                  </label>
                  <input
                    id="set-max"
                    className={inputClass}
                    inputMode="numeric"
                    value={draft.maxCycles}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, maxCycles: e.target.value }))
                    }
                  />
                </div>
              </div>
              <FieldError message={settingsError ?? undefined} />
              <div className="flex flex-wrap gap-2">
                <Button type="button" className={btnGreen} onClick={saveSettings}>
                  Save
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSettingsOpen(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              className={btnGreen}
              onClick={onCycleCalculate}
            >
              Calculate
            </Button>
            <Button type="button" variant="outline" onClick={onCycleClear}>
              Clear
            </Button>
            <button
              type="button"
              className="text-sm font-medium text-sky-700 underline-offset-2 hover:underline"
              onClick={() => setSettingsOpen((v) => !v)}
            >
              Settings
            </button>
          </div>

          {cycleResult ? (
            <CycleResults
              result={cycleResult}
              hourCycle={cycleInput.hourCycle}
            />
          ) : null}
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-base font-semibold text-accent">
          Sleep Length Calculator
        </h2>
        <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
          Compute what time to wake up or go to bed for a given sleep duration.
          Use the Hours Calculator if you already know both times. Deduct time
          to fall asleep when estimating actual sleep.
        </p>
        <div className={panelClass}>
          <ModeRadios
            name="sleep-length-mode"
            mode={lengthInput.mode}
            onChange={(mode) => setLength({ mode })}
          />
          <TimeRow
            id="length"
            clock={lengthInput.clock}
            hourCycle={lengthInput.hourCycle}
            errors={lengthErrors}
            onClock={(patch) =>
              setLength({ clock: { ...lengthInput.clock, ...patch } })
            }
            onHourCycle={(hourCycle) => setLength({ hourCycle })}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="dur-h">
                Sleep hours
              </label>
              <input
                id="dur-h"
                className={inputClass}
                inputMode="numeric"
                value={lengthInput.durationHours}
                onChange={(e) => setLength({ durationHours: e.target.value })}
                aria-invalid={Boolean(lengthErrors.durationHours)}
              />
              <FieldError message={lengthErrors.durationHours} />
            </div>
            <div>
              <label className={labelClass} htmlFor="dur-m">
                Sleep minutes
              </label>
              <input
                id="dur-m"
                className={inputClass}
                inputMode="numeric"
                value={lengthInput.durationMinutes}
                onChange={(e) => setLength({ durationMinutes: e.target.value })}
                aria-invalid={Boolean(lengthErrors.durationMinutes)}
              />
              <FieldError message={lengthErrors.durationMinutes} />
            </div>
          </div>
          <FieldError message={lengthErrors.form} />
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              className={btnGreen}
              onClick={onLengthCalculate}
            >
              Calculate
            </Button>
            <Button type="button" variant="outline" onClick={onLengthClear}>
              Clear
            </Button>
          </div>
          {lengthResult ? (
            <LengthResults
              result={lengthResult}
              hourCycle={lengthInput.hourCycle}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
