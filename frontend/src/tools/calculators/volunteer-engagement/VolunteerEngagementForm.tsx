'use client';

import {
  ACTIVITY_OPTIONS,
  CHANNEL_OPTIONS,
  DURATION_OPTIONS,
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  INTEREST_OPTIONS,
  WEEKLY_HOURS_OPTIONS,
  type ActivityId,
  type ChannelId,
  type DurationId,
  type InterestId,
  type WeeklyHoursId,
} from './config';
import type {
  VolunteerEngagementFieldErrors,
  VolunteerEngagementInput,
  VolunteerEngagementResult,
} from './types';

const cardClass =
  'rounded-xl border border-border bg-white px-3 py-3 shadow-sm sm:px-4';
const headingClass = 'text-sm font-semibold text-accent';
const hintClass = 'mt-1 text-xs text-muted-foreground';
const selectClass =
  'mt-3 h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-4';
const optionClass =
  'flex items-start gap-2.5 text-sm leading-snug text-accent';

interface Props {
  input: VolunteerEngagementInput;
  errors: VolunteerEngagementFieldErrors;
  result: VolunteerEngagementResult | null;
  incomplete: boolean;
  missing: string[];
  onEdit: (patch: Partial<VolunteerEngagementInput>) => void;
  onToggleActivity: (id: ActivityId) => void;
  onToggleChannel: (id: ChannelId) => void;
  onToggleInterest: (id: InterestId) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-2 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function VolunteerEngagementForm({
  input,
  errors,
  result,
  incomplete,
  missing,
  onEdit,
  onToggleActivity,
  onToggleChannel,
  onToggleInterest,
}: Props) {
  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div
        className={`${cardClass} ${
          !input.volunteeringDuration && incomplete
            ? 'ring-1 ring-amber-300/80'
            : ''
        }`}
      >
        <h3 className={headingClass}>
          Since what year have you been an active volunteer?
        </h3>
        <p className={hintClass}>Pick one.</p>
        <label className="sr-only" htmlFor="ve-duration">
          Volunteering duration
        </label>
        <select
          id="ve-duration"
          className={selectClass}
          value={input.volunteeringDuration}
          onChange={(e) =>
            onEdit({
              volunteeringDuration: e.target.value as DurationId | '',
            })
          }
        >
          <option value="">Select</option>
          {DURATION_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        <FieldError message={errors.volunteeringDuration} />
      </div>

      <fieldset
        className={`${cardClass} ${
          input.participationActivities.length === 0 && incomplete
            ? 'ring-1 ring-amber-300/80'
            : ''
        }`}
      >
        <legend className={headingClass}>How do you usually participate?</legend>
        <p className={hintClass}>Select all that apply.</p>
        <ul className="mt-3 space-y-2.5">
          {ACTIVITY_OPTIONS.map((o) => (
            <li key={o.id}>
              <label className={optionClass}>
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 shrink-0"
                  checked={input.participationActivities.includes(o.id)}
                  onChange={() => onToggleActivity(o.id)}
                />
                <span>{o.label}</span>
              </label>
            </li>
          ))}
        </ul>
        <FieldError message={errors.participationActivities} />
      </fieldset>

      <fieldset
        className={`${cardClass} ${
          !input.weeklyHours && incomplete ? 'ring-1 ring-amber-300/80' : ''
        }`}
      >
        <legend className={headingClass}>How often do you participate?</legend>
        <p className={hintClass}>
          On average, how many hours per week do you dedicate to volunteering?
        </p>
        <ul className="mt-3 space-y-2.5">
          {WEEKLY_HOURS_OPTIONS.map((o) => (
            <li key={o.id}>
              <label className={optionClass}>
                <input
                  type="radio"
                  name="ve-weekly-hours"
                  className="mt-0.5 h-4 w-4 shrink-0"
                  checked={input.weeklyHours === o.id}
                  onChange={() =>
                    onEdit({ weeklyHours: o.id as WeeklyHoursId })
                  }
                />
                <span>{o.label}</span>
              </label>
            </li>
          ))}
        </ul>
        <FieldError message={errors.weeklyHours} />
      </fieldset>

      <fieldset
        className={`${cardClass} ${
          input.communicationChannels.length === 0 && incomplete
            ? 'ring-1 ring-amber-300/80'
            : ''
        }`}
      >
        <legend className={headingClass}>
          How do you usually stay connected with the organization?
        </legend>
        <p className={hintClass}>Select all that apply.</p>
        <ul className="mt-3 space-y-2.5">
          {CHANNEL_OPTIONS.map((o) => (
            <li key={o.id}>
              <label className={optionClass}>
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 shrink-0"
                  checked={input.communicationChannels.includes(o.id)}
                  onChange={() => onToggleChannel(o.id)}
                />
                <span>{o.label}</span>
              </label>
            </li>
          ))}
        </ul>
        <FieldError message={errors.communicationChannels} />
      </fieldset>

      <fieldset
        className={`${cardClass} ${
          input.actionInterests.length === 0 && incomplete
            ? 'ring-1 ring-amber-300/80'
            : ''
        }`}
      >
        <legend className={headingClass}>
          Which volunteer action areas are you most interested in?
        </legend>
        <p className={hintClass}>Select all that apply.</p>
        <ul className="mt-3 space-y-2.5">
          {INTEREST_OPTIONS.map((o) => (
            <li key={o.id}>
              <label className={optionClass}>
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 shrink-0"
                  checked={input.actionInterests.includes(o.id)}
                  onChange={() => onToggleInterest(o.id)}
                />
                <span>{o.label}</span>
              </label>
            </li>
          ))}
        </ul>
        {input.actionInterests.includes('other') ? (
          <div className="mt-3">
            <label
              className="mb-1.5 block text-[13px] font-medium text-accent"
              htmlFor="ve-other-interest"
            >
              Describe other interest
            </label>
            <input
              id="ve-other-interest"
              type="text"
              className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
              value={input.otherActionInterest}
              placeholder="Optional"
              onChange={(e) =>
                onEdit({ otherActionInterest: e.target.value })
              }
            />
          </div>
        ) : null}
        <FieldError message={errors.actionInterests} />
      </fieldset>

      <div className={outClass}>
        <h3 className="mb-2 text-sm font-semibold text-accent">Score</h3>
        <p className="mb-3 text-xs text-muted-foreground">Here&apos;s your score!</p>
        {result ? (
          <div className="space-y-3 text-sm text-accent" aria-live="polite">
            <div className="flex items-center gap-4">
              <div
                className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-primary/40 bg-white"
                role="img"
                aria-label={`Score ${result.score} out of 100`}
              >
                <span className="text-2xl font-semibold tabular-nums">
                  {result.score}
                </span>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Engagement score</p>
                <p className="text-xl font-semibold tabular-nums">
                  {result.score}
                  <span className="text-sm font-medium text-muted-foreground">
                    /100
                  </span>
                </p>
                <p className="mt-1 font-semibold">{result.profileTitle}</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {result.profileDescription}
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>Experience: {Math.round(result.categories.experience)}</li>
              <li>Activities: {Math.round(result.categories.activities)}</li>
              <li>Weekly hours: {Math.round(result.categories.weeklyHours)}</li>
              <li>
                Communication: {Math.round(result.categories.communication)}
              </li>
              <li>Interests: {Math.round(result.categories.interests)}</li>
              <li>
                Selected: {result.activityCount} activities ·{' '}
                {result.channelCount} channels · {result.interestCount}{' '}
                scored interests
              </li>
            </ul>
            <pre className="whitespace-pre-wrap rounded-lg border border-border/60 bg-white/70 px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
              {result.breakdownText}
            </pre>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">
              {incomplete
                ? EMPTY_RESULT_MESSAGE
                : 'Unable to calculate engagement score.'}
            </p>
            {missing.length > 0 ? (
              <p className="text-xs text-amber-800" role="status">
                Still needed: {missing.join(', ')}.
              </p>
            ) : null}
            {errors.form && incomplete ? (
              <FieldError message={errors.form} />
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
