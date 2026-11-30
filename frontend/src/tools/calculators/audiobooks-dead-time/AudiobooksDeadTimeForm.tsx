'use client';

import {
  EFFICIENCY_PRESETS,
  EXAMPLE_PRESETS,
  FIELD_OPTIONS,
  PLAYBACK_PRESETS,
  type AudiobooksDeadTimeFieldErrors,
  type AudiobooksDeadTimeInput,
  type DurationUnit,
  type EfficiencyPreset,
  type FieldOfInterest,
  type PlaybackPreset,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: AudiobooksDeadTimeInput;
  errors: AudiobooksDeadTimeFieldErrors;
  onChange: (next: AudiobooksDeadTimeInput) => void;
}

export function AudiobooksDeadTimeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<AudiobooksDeadTimeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate reclaimable listening opportunities from daily routines. Never
        listen when it would reduce safety or required awareness.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
            onClick={() => onChange({ ...input, ...ex.patch })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ activitiesOpen: !input.activitiesOpen })}
          aria-expanded={input.activitiesOpen}
        >
          How much time do you spend on these activities daily?
          <span className="text-xs font-normal text-muted-foreground">
            {input.activitiesOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.activitiesOpen ? (
          <div className="mt-3 space-y-3">
            <div className="flex gap-2">
              {(
                [
                  ['minutes', 'Minutes/day'],
                  ['hours', 'Hours/day'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={`h-9 flex-1 rounded-lg border text-xs font-medium ${
                    input.activityUnit === value
                      ? 'border-accent bg-accent text-white'
                      : 'border-border bg-white text-accent'
                  }`}
                  onClick={() => set({ activityUnit: value as DurationUnit })}
                >
                  {label}
                </button>
              ))}
            </div>
            {(
              [
                ['traveling', 'Traveling', input.traveling, 'traveling'],
                [
                  'householdChores',
                  'Household chores',
                  input.householdChores,
                  'householdChores',
                ],
                ['exercising', 'Exercising', input.exercising, 'exercising'],
                ['otherTime', 'Other time', input.otherTime, 'otherTime'],
              ] as const
            ).map(([key, label, value, errKey]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`ab-${key}`}>
                  {label}
                </label>
                <input
                  id={`ab-${key}`}
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={value}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
                {errors[errKey] ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors[errKey]}
                  </p>
                ) : null}
              </div>
            ))}
            <div>
              <label className={labelClass} htmlFor="ab-days">
                Listening days per week
              </label>
              <input
                id="ab-days"
                type="number"
                min={1}
                max={7}
                step={1}
                className={inputClass}
                value={input.listeningDaysPerWeek}
                onChange={(e) =>
                  set({ listeningDaysPerWeek: e.target.value })
                }
              />
              {errors.listeningDaysPerWeek ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.listeningDaysPerWeek}
                </p>
              ) : (
                <p className={hintClass}>Whole number from 1 to 7.</p>
              )}
            </div>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ prefsOpen: !input.prefsOpen })}
          aria-expanded={input.prefsOpen}
        >
          Audiobook listening preferences
          <span className="text-xs font-normal text-muted-foreground">
            {input.prefsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.prefsOpen ? (
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="ab-field">
                Field of interest
              </label>
              <select
                id="ab-field"
                className={inputClass}
                value={input.fieldOfInterest}
                onChange={(e) =>
                  set({
                    fieldOfInterest: e.target.value as FieldOfInterest,
                  })
                }
              >
                {FIELD_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <p className={hintClass}>
                Descriptive only—does not change the math.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
              <div>
                <label className={labelClass} htmlFor="ab-length">
                  Audiobook length
                </label>
                <input
                  id="ab-length"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.audiobookLength}
                  onChange={(e) => set({ audiobookLength: e.target.value })}
                />
                {errors.audiobookLength ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.audiobookLength}
                  </p>
                ) : null}
              </div>
              <div>
                <p className={labelClass}>Unit</p>
                <div className="flex gap-1">
                  {(
                    [
                      ['hours', 'hr'],
                      ['minutes', 'min'],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      className={`h-11 flex-1 rounded-lg border px-3 text-xs font-medium ${
                        input.audiobookLengthUnit === value
                          ? 'border-accent bg-accent text-white'
                          : 'border-border bg-white text-accent'
                      }`}
                      onClick={() =>
                        set({ audiobookLengthUnit: value as DurationUnit })
                      }
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className={labelClass}>Listening efficiency</p>
              <div className="space-y-2" role="radiogroup" aria-label="Efficiency">
                {(
                  [
                    ['focused', 'Focused — 100%'],
                    ['well-concentrated', 'Well-concentrated — 95%'],
                    ['medium', 'Medium concentration — 75%'],
                    ['distracted', 'Distracted — 50%'],
                    ['custom', 'Custom'],
                  ] as const
                ).map(([value, label]) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm ${
                      input.efficiencyPreset === value
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-border bg-white text-accent'
                    }`}
                  >
                    <input
                      type="radio"
                      name="efficiency"
                      checked={input.efficiencyPreset === value}
                      onChange={() =>
                        set({ efficiencyPreset: value as EfficiencyPreset })
                      }
                      className="h-4 w-4"
                    />
                    {label}
                    {value !== 'custom' ? (
                      <span className="ml-auto text-xs text-muted-foreground">
                        {EFFICIENCY_PRESETS[value]}%
                      </span>
                    ) : null}
                  </label>
                ))}
              </div>
              {input.efficiencyPreset === 'custom' ? (
                <div className="mt-2">
                  <label className={labelClass} htmlFor="ab-eff-custom">
                    Custom efficiency (%)
                  </label>
                  <input
                    id="ab-eff-custom"
                    type="number"
                    min={0}
                    max={100}
                    step="any"
                    className={inputClass}
                    value={input.customEfficiency}
                    onChange={(e) => set({ customEfficiency: e.target.value })}
                  />
                  {errors.customEfficiency ? (
                    <p className="mt-1 text-xs text-destructive">
                      {errors.customEfficiency}
                    </p>
                  ) : (
                    <p className={hintClass}>
                      Usable-attention estimate—not exact comprehension %.
                    </p>
                  )}
                </div>
              ) : (
                <p className={hintClass}>
                  Efficiency scales available time; it is not a comprehension
                  guarantee.
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ advancedOpen: !input.advancedOpen })}
          aria-expanded={input.advancedOpen}
        >
          Playback speed
          <span className="text-xs font-normal text-muted-foreground">
            {input.advancedOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.advancedOpen ? (
          <div className="mt-3 space-y-2">
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {(
                [
                  ['0.75', '0.75×'],
                  ['1', '1.0×'],
                  ['1.25', '1.25×'],
                  ['1.5', '1.5×'],
                  ['1.75', '1.75×'],
                  ['2', '2.0×'],
                  ['custom', 'Custom'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={`h-11 rounded-lg border text-xs font-medium ${
                    input.playbackPreset === value
                      ? 'border-accent bg-accent text-white'
                      : 'border-border bg-white text-accent'
                  }`}
                  onClick={() =>
                    set({ playbackPreset: value as PlaybackPreset })
                  }
                >
                  {label}
                </button>
              ))}
            </div>
            {input.playbackPreset === 'custom' ? (
              <div>
                <label className={labelClass} htmlFor="ab-speed-custom">
                  Custom playback speed
                </label>
                <input
                  id="ab-speed-custom"
                  type="number"
                  min={0}
                  step="0.05"
                  className={inputClass}
                  value={input.customPlayback}
                  onChange={(e) => set({ customPlayback: e.target.value })}
                />
                {errors.customPlayback ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.customPlayback}
                  </p>
                ) : null}
              </div>
            ) : (
              <p className={hintClass}>
                Current:{' '}
                {
                  PLAYBACK_PRESETS[
                    input.playbackPreset as Exclude<PlaybackPreset, 'custom'>
                  ]
                }
                × — shortens playback duration; efficiency still scales available
                time separately.
              </p>
            )}
          </div>
        ) : (
          <p className={`${hintClass} mt-2`}>
            Playback {input.playbackPreset === 'custom' ? input.customPlayback : PLAYBACK_PRESETS[input.playbackPreset as Exclude<PlaybackPreset, 'custom'>]}
            × — expand to change.
          </p>
        )}
      </div>
    </div>
  );
}
