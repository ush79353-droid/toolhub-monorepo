'use client';

import type {
  ApgarPoints,
  ApgarScoreFieldErrors,
  ApgarScoreInput,
  ApgarScoreResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultBox =
  'flex h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 text-sm tabular-nums text-accent';

interface FormProps {
  input: ApgarScoreInput;
  errors: ApgarScoreFieldErrors;
  result: ApgarScoreResult | null;
  onChange: (input: ApgarScoreInput) => void;
}

const GROUPS: {
  key: keyof ApgarScoreInput;
  legend: string;
  name: string;
  options: { value: 0 | 1 | 2; label: string }[];
}[] = [
  {
    key: 'appearance',
    legend: 'Skin color (Appearance)',
    name: 'apgar-appearance',
    options: [
      { value: 0, label: 'Blue or pale all over (0 pts)' },
      { value: 1, label: 'Blue at extremities, body pink (1 pt)' },
      { value: 2, label: 'Pink all over (2 pts)' },
    ],
  },
  {
    key: 'pulse',
    legend: 'Heart rate (Pulse)',
    name: 'apgar-pulse',
    options: [
      { value: 0, label: 'Absent (0 pts)' },
      { value: 1, label: '< 100 beats per minute (1 pt)' },
      {
        value: 2,
        label: '≥ 100 beats per minute (2 pts)',
      },
    ],
  },
  {
    key: 'grimace',
    legend: 'Reflex irritability (Grimace)',
    name: 'apgar-grimace',
    options: [
      { value: 0, label: 'No response to stimulation (0 pts)' },
      { value: 1, label: 'Grimace on stimulation (1 pt)' },
      {
        value: 2,
        label: 'Cry or active withdrawal on stimulation (2 pts)',
      },
    ],
  },
  {
    key: 'activity',
    legend: 'Muscle tone (Activity)',
    name: 'apgar-activity',
    options: [
      { value: 0, label: 'None, muscles are limp (0 pts)' },
      { value: 1, label: 'Some flexion (1 pt)' },
      {
        value: 2,
        label: 'Active motion, flexed arms and legs (2 pts)',
      },
    ],
  },
  {
    key: 'respiration',
    legend: 'Respiration',
    name: 'apgar-respiration',
    options: [
      { value: 0, label: 'Absent (0 pts)' },
      {
        value: 1,
        label: 'Weak cry, irregular breathing, gasping (1 pt)',
      },
      { value: 2, label: 'Strong cry (2 pts)' },
    ],
  },
];

export function ApgarScoreForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (key: keyof ApgarScoreInput, value: ApgarPoints) =>
    onChange({ ...input, [key]: value });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational APGAR score (0–10). Answer all five groups — selecting a
        0-point finding is not the same as leaving a group unanswered. Pulse
        score 2 uses ≥100 bpm (primary standard).
      </p>

      {GROUPS.map((group) => (
        <section key={group.key} className={sectionClass} aria-label={group.legend}>
          <fieldset>
            <legend className={labelClass}>{group.legend}</legend>
            <div className="space-y-2">
              {group.options.map((opt) => (
                <label
                  key={opt.value}
                  className="flex cursor-pointer items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name={group.name}
                    className="h-4 w-4 accent-primary"
                    checked={input[group.key] === opt.value}
                    onChange={() => set(group.key, opt.value)}
                  />
                  {opt.label}
                </label>
              ))}
            </div>
            {errors[group.key] ? (
              <p className="mt-1 text-xs text-destructive">{errors[group.key]}</p>
            ) : null}
          </fieldset>
        </section>
      ))}

      <section className={sectionClass} aria-label="Results">
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        <p className={labelClass}>APGAR score</p>
        {result ? (
          <div className="space-y-2">
            <div className={resultBox}>
              {result.total} <span className="ml-1 text-muted-foreground">pts</span>
            </div>
            <p className="text-sm leading-relaxed text-accent">
              {result.interpretation}
            </p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </div>
        ) : (
          <div className={resultBox}>
            <span className="text-muted-foreground">Answer all five findings</span>
          </div>
        )}
      </section>
    </form>
  );
}
