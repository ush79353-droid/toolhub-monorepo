'use client';

import type { ReactNode } from 'react';
import {
  ACTIVITY_OPTIONS,
  DIFFICULTY_OPTIONS,
  FREQUENCY_OPTIONS,
  LANGUAGE_OPTIONS,
  TIME_UNIT_OPTIONS,
  type ActivityType,
  type LanguageDifficulty,
  type TikTokFieldErrors,
  type TikTokTimeInput,
  type TikTokTimeResult,
  type TimeUnit,
  type UsageFrequency,
  type WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';
const outClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent';

interface Props {
  input: TikTokTimeInput;
  errors: TikTokFieldErrors;
  result: TikTokTimeResult | null;
  onChange: (next: TikTokTimeInput) => void;
}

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
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

function OutRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={outClass} aria-live="polite">
        {value}
      </div>
    </div>
  );
}

export function TikTokTimeAlternativesForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<TikTokTimeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate TikTok time, then explore language study, activity calories,
        and alternative media—opportunity models only, not guarantees.
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="My TikTok habit"
        open={input.habitOpen}
        onToggle={() => set({ habitOpen: !input.habitOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="tt-sessions">
            I binge TikTok
          </label>
          <div className="flex gap-2">
            <input
              id="tt-sessions"
              type="text"
              inputMode="numeric"
              className={inputClass}
              value={input.sessions}
              onChange={(e) => set({ sessions: e.target.value })}
              aria-invalid={Boolean(errors.sessions)}
            />
            <select
              className={`${inputClass} max-w-[10rem]`}
              value={input.frequency}
              aria-label="Session frequency"
              onChange={(e) =>
                set({ frequency: e.target.value as UsageFrequency })
              }
            >
              {FREQUENCY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.sessions} />
        </div>

        <div>
          <label className={labelClass} htmlFor="tt-duration">
            Per session
          </label>
          <div className="flex gap-2">
            <input
              id="tt-duration"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.sessionDuration}
              onChange={(e) => set({ sessionDuration: e.target.value })}
              aria-invalid={Boolean(errors.sessionDuration)}
            />
            <select
              className={`${inputClass} max-w-[8rem]`}
              value={input.durationUnit}
              aria-label="Session duration unit"
              onChange={(e) =>
                set({ durationUnit: e.target.value as TimeUnit })
              }
            >
              {TIME_UNIT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.sessionDuration} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <OutRow
            label="Daily TikTok time"
            value={result?.dailyLabel ?? '—'}
          />
          <OutRow
            label="Weekly TikTok time"
            value={result?.weeklyLabel ?? '—'}
          />
          <OutRow
            label="Monthly TikTok time (avg)"
            value={result?.monthlyLabel ?? '—'}
          />
          <OutRow
            label="Yearly TikTok time"
            value={result?.yearlyLabel ?? '—'}
          />
        </div>
        <p className={hintClass}>
          Monthly uses an average month ({`≈30.4375`} days), not a specific
          calendar month.
        </p>
      </Section>

      <Section
        title="Learn a new language"
        open={input.languageOpen}
        onToggle={() => set({ languageOpen: !input.languageOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="tt-diff">
            Language difficulty
          </label>
          <select
            id="tt-diff"
            className={inputClass}
            value={input.difficulty}
            onChange={(e) =>
              set({ difficulty: e.target.value as LanguageDifficulty })
            }
          >
            {DIFFICULTY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="tt-lang">
            Language
          </label>
          <select
            id="tt-lang"
            className={inputClass}
            value={
              LANGUAGE_OPTIONS.includes(
                input.language as (typeof LANGUAGE_OPTIONS)[number]
              )
                ? input.language
                : 'Other'
            }
            onChange={(e) => {
              const v = e.target.value;
              set({ language: v === 'Other' ? input.language || 'Other' : v });
            }}
          >
            {LANGUAGE_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {(input.language === 'Other' ||
            !LANGUAGE_OPTIONS.includes(
              input.language as (typeof LANGUAGE_OPTIONS)[number]
            )) && (
            <input
              className={`${inputClass} mt-2`}
              value={input.language === 'Other' ? '' : input.language}
              placeholder="Custom language"
              aria-label="Custom language"
              onChange={(e) =>
                set({ language: e.target.value || 'Other' })
              }
            />
          )}
          <FieldError message={errors.language} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <OutRow
            label="Daily study time"
            value={result ? `${result.languageDailyMinutes} min` : '—'}
          />
          <OutRow
            label="Yearly study hours"
            value={
              result ? `~${result.languageStudyHoursYear} h` : '—'
            }
          />
          <OutRow
            label="Illustrative benchmark"
            value={
              result
                ? `${result.languageBenchmarkHours} h (${result.difficulty})`
                : '—'
            }
          />
          <OutRow
            label="Progress vs benchmark"
            value={
              result ? `~${result.languageProgressPercent}%` : '—'
            }
          />
        </div>
        <p className={hintClass}>
          Benchmarks are rough planning figures for basic conversational
          familiarity—not a fluency guarantee.
        </p>
      </Section>

      <Section
        title="Lose weight and have fun"
        open={input.activityOpen}
        onToggle={() => set({ activityOpen: !input.activityOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="tt-act">
            Activity
          </label>
          <select
            id="tt-act"
            className={inputClass}
            value={input.activity}
            onChange={(e) =>
              set({ activity: e.target.value as ActivityType })
            }
          >
            {ACTIVITY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="tt-wt">
            Your weight
          </label>
          <div className="flex gap-2">
            <input
              id="tt-wt"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.weight}
              onChange={(e) => set({ weight: e.target.value })}
              aria-invalid={Boolean(errors.weight)}
            />
            <select
              className={`${inputClass} max-w-[5rem]`}
              value={input.weightUnit}
              aria-label="Weight unit"
              onChange={(e) =>
                set({ weightUnit: e.target.value as WeightUnit })
              }
            >
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
          <FieldError message={errors.weight} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <OutRow
            label="You will burn (daily)"
            value={
              result ? `~${result.caloriesDaily} kcal` : '—'
            }
          />
          <OutRow
            label="Weekly"
            value={
              result ? `~${result.caloriesWeekly} kcal` : '—'
            }
          />
          <OutRow
            label="Yearly"
            value={
              result ? `~${result.caloriesYearly} kcal` : '—'
            }
          />
          <OutRow
            label="You can lose up to (illustrative)"
            value={
              result
                ? `~${result.illustrativeKgYear} kg/year energy equiv.`
                : '—'
            }
          />
        </div>
        <p className={hintClass}>
          MET {result?.met ?? '—'} · kcal = MET×3.5×kg/200×minutes. Body-fat
          energy equivalent (~7700 kcal/kg) is labeled only—not guaranteed
          weight loss.
        </p>
      </Section>

      <Section
        title="Alternative content"
        open={input.contentOpen}
        onToggle={() => set({ contentOpen: !input.contentOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="tt-vid">
            Avg. video length (you can watch)
          </label>
          <div className="flex gap-2">
            <input
              id="tt-vid"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.averageVideoMinutes}
              onChange={(e) =>
                set({ averageVideoMinutes: e.target.value })
              }
            />
            <span className="flex h-11 items-center text-xs text-muted-foreground">
              min
            </span>
          </div>
          <FieldError message={errors.averageVideoMinutes} />
          <OutRow
            label="Videos per day"
            value={result ? `~${result.videosDaily}` : '—'}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="tt-pod">
            Avg. podcast length (you can listen to)
          </label>
          <div className="flex gap-2">
            <input
              id="tt-pod"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.averagePodcastMinutes}
              onChange={(e) =>
                set({ averagePodcastMinutes: e.target.value })
              }
            />
            <span className="flex h-11 items-center text-xs text-muted-foreground">
              min
            </span>
          </div>
          <FieldError message={errors.averagePodcastMinutes} />
          <OutRow
            label="Podcasts per day"
            value={result ? `~${result.podcastsDaily}` : '—'}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="tt-read">
            Reading speed (you can read)
          </label>
          <div className="flex gap-2">
            <input
              id="tt-read"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.readingPagesPerHour}
              onChange={(e) =>
                set({ readingPagesPerHour: e.target.value })
              }
            />
            <span className="flex h-11 items-center text-xs text-muted-foreground">
              pages/h
            </span>
          </div>
          <FieldError message={errors.readingPagesPerHour} />
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <OutRow
              label="Pages per day"
              value={
                result ? `~${result.readingPagesDaily}` : '—'
              }
            />
            <OutRow
              label="Books per year (≈250 pp)"
              value={result ? `~${result.booksPerYear}` : '—'}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
