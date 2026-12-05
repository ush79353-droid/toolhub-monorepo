'use client';

import {
  EFFICIENCY_PRESETS,
  EXAMPLE_PRESETS,
  PLAYBACK_PRESETS,
  type DurationUnit,
  type EfficiencyPreset,
  type PlaybackPreset,
  type PodcastDeadTimeFieldErrors,
  type PodcastDeadTimeInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: PodcastDeadTimeInput;
  errors: PodcastDeadTimeFieldErrors;
  onChange: (next: PodcastDeadTimeInput) => void;
}

export function PodcastDeadTimeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<PodcastDeadTimeInput>) =>
    onChange({ ...input, ...patch });

  const addCustom = () => {
    set({
      customActivities: [
        ...input.customActivities,
        {
          id: `c-${Date.now()}`,
          label: '',
          value: '0',
        },
      ],
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate potential podcast listening during routine activities. Never
        listen when full attention to safety is required. Avoid double-counting
        overlapping activities.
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
          How much time do you spend on these things daily?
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
                [
                  'otherTime',
                  'Other available time',
                  input.otherTime,
                  'otherTime',
                ],
              ] as const
            ).map(([key, label, value, errKey]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`pod-${key}`}>
                  {label}
                </label>
                <input
                  id={`pod-${key}`}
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

            {input.customActivities.map((row, idx) => (
              <div
                key={row.id}
                className="grid gap-2 rounded-lg border border-border bg-white p-2 sm:grid-cols-[1fr_6rem_auto]"
              >
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Custom activity"
                  aria-label={`Custom activity ${idx + 1} name`}
                  value={row.label}
                  onChange={(e) => {
                    const next = [...input.customActivities];
                    next[idx] = { ...row, label: e.target.value };
                    set({ customActivities: next });
                  }}
                />
                <input
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  aria-label={`Custom activity ${idx + 1} time`}
                  value={row.value}
                  onChange={(e) => {
                    const next = [...input.customActivities];
                    next[idx] = { ...row, value: e.target.value };
                    set({ customActivities: next });
                  }}
                />
                <button
                  type="button"
                  className="h-11 rounded-lg border border-border px-3 text-xs text-accent"
                  onClick={() =>
                    set({
                      customActivities: input.customActivities.filter(
                        (c) => c.id !== row.id
                      ),
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
            {errors.customActivities ? (
              <p className="text-xs text-destructive">{errors.customActivities}</p>
            ) : null}
            <button
              type="button"
              className="h-9 rounded-lg border border-border bg-white px-3 text-xs font-medium text-accent"
              onClick={addCustom}
            >
              Add custom activity
            </button>

            <div>
              <label className={labelClass} htmlFor="pod-days">
                Listening days per week
              </label>
              <input
                id="pod-days"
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
                <p className={hintClass}>
                  Activity times are per listening day—not multiplied by 7 again.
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
          onClick={() => set({ prefsOpen: !input.prefsOpen })}
          aria-expanded={input.prefsOpen}
        >
          Podcast listening preferences
          <span className="text-xs font-normal text-muted-foreground">
            {input.prefsOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.prefsOpen ? (
          <div className="mt-3 space-y-3">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
              <div>
                <label className={labelClass} htmlFor="pod-ep-len">
                  Average podcast episode length
                </label>
                <input
                  id="pod-ep-len"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.episodeLength}
                  onChange={(e) => set({ episodeLength: e.target.value })}
                />
                {errors.episodeLength ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.episodeLength}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="pod-ep-unit">
                  Unit
                </label>
                <select
                  id="pod-ep-unit"
                  className={inputClass}
                  value={input.episodeLengthUnit}
                  onChange={(e) =>
                    set({
                      episodeLengthUnit: e.target.value as DurationUnit,
                    })
                  }
                >
                  <option value="minutes">Minutes</option>
                  <option value="hours">Hours</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass} htmlFor="pod-eff">
                Listening efficiency
              </label>
              <select
                id="pod-eff"
                className={inputClass}
                value={input.efficiencyPreset}
                onChange={(e) =>
                  set({
                    efficiencyPreset: e.target.value as EfficiencyPreset,
                  })
                }
              >
                <option value="focused">
                  Focused listening — {EFFICIENCY_PRESETS.focused}%
                </option>
                <option value="mostly">
                  Mostly attentive — {EFFICIENCY_PRESETS.mostly}%
                </option>
                <option value="moderate">
                  Moderate attention — {EFFICIENCY_PRESETS.moderate}%
                </option>
                <option value="occasional">
                  Occasionally attentive — {EFFICIENCY_PRESETS.occasional}%
                </option>
                <option value="custom">Custom percentage</option>
              </select>
              <p className={hintClass}>
                Assumption about suitable listening attention—not a measured
                comprehension score.
              </p>
              {input.efficiencyPreset === 'custom' ? (
                <input
                  type="number"
                  min={1}
                  max={100}
                  className={`mt-2 ${inputClass}`}
                  value={input.customEfficiency}
                  onChange={(e) => set({ customEfficiency: e.target.value })}
                  aria-label="Custom efficiency percent"
                />
              ) : null}
              {errors.customEfficiency ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.customEfficiency}
                </p>
              ) : null}
            </div>

            <div>
              <label className={labelClass} htmlFor="pod-speed">
                Playback speed
              </label>
              <select
                id="pod-speed"
                className={inputClass}
                value={input.playbackPreset}
                onChange={(e) =>
                  set({ playbackPreset: e.target.value as PlaybackPreset })
                }
              >
                {Object.entries(PLAYBACK_PRESETS).map(([key, speed]) => (
                  <option key={key} value={key}>
                    {speed}×
                  </option>
                ))}
                <option value="custom">Custom speed</option>
              </select>
              {input.playbackPreset === 'custom' ? (
                <input
                  type="number"
                  min={0.25}
                  max={4}
                  step="any"
                  className={`mt-2 ${inputClass}`}
                  value={input.customPlayback}
                  onChange={(e) => set({ customPlayback: e.target.value })}
                  aria-label="Custom playback speed"
                />
              ) : null}
              {errors.customPlayback ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.customPlayback}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
