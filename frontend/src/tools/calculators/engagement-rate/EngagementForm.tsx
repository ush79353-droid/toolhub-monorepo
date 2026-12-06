'use client';

import { formatEngagementPercentage } from './calculation';
import {
  GUIDANCE_NOTE,
  MAX_POSTS,
  MODE_OPTIONS,
  createPost,
  denominatorLabel,
  type EngagementFieldErrors,
  type EngagementInput,
  type EngagementMode,
  type EngagementResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const btnClass =
  'inline-flex h-10 items-center justify-center rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent hover:bg-muted/40 disabled:opacity-50';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-3 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: EngagementInput;
  errors: EngagementFieldErrors;
  result: EngagementResult | null;
  onChange: (next: EngagementInput) => void;
}

export function EngagementForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<EngagementInput>) =>
    onChange({ ...input, ...patch });

  const singleMode = input.mode !== 'average';
  const denLabel = singleMode
    ? denominatorLabel(input.mode as Exclude<EngagementMode, 'average'>)
    : 'Reach';

  const sectionTitle =
    input.mode === 'reach'
      ? 'ER by reach for a single post'
      : input.mode === 'impressions'
        ? 'ER by impressions for a single post'
        : input.mode === 'followers'
          ? 'ER by followers for a single post'
          : input.mode === 'views'
            ? 'ER by views for a single post'
            : 'Average ER for a number of posts';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="er-method">
          What do you want to calculate?
        </label>
        <select
          id="er-method"
          className={selectClass}
          value={input.mode}
          onChange={(e) => set({ mode: e.target.value as EngagementMode })}
        >
          {MODE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {MODE_OPTIONS.find((o) => o.value === input.mode)?.description}
        </p>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">{sectionTitle}</h3>

        {singleMode ? (
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="er-eng">
                Total engagements per post
              </label>
              <input
                id="er-eng"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.engagements}
                onChange={(e) => set({ engagements: e.target.value })}
                aria-invalid={Boolean(errors.engagements)}
              />
              <FieldError message={errors.engagements} />
            </div>
            <div>
              <label className={labelClass} htmlFor="er-den">
                {denLabel} per post
              </label>
              <input
                id="er-den"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.denominator}
                onChange={(e) => set({ denominator: e.target.value })}
                aria-invalid={Boolean(errors.denominator)}
              />
              <FieldError message={errors.denominator} />
            </div>
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            <p className="text-xs text-muted-foreground">
              Enter engagements and reach for each post. The calculator shows
              each post’s ER by reach, the arithmetic average of those rates,
              and the weighted aggregate (total engagements ÷ total reach).
            </p>
            {input.posts.map((post, i) => (
              <div
                key={post.id}
                className="space-y-2 rounded-lg border border-border bg-white/60 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-accent">
                    Post #{i + 1}
                  </p>
                  <button
                    type="button"
                    className="text-xs text-muted-foreground hover:text-destructive disabled:opacity-40"
                    disabled={input.posts.length <= 1}
                    onClick={() =>
                      set({
                        posts: input.posts.filter((_, idx) => idx !== i),
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
                <div>
                  <label className={labelClass} htmlFor={`er-p-eng-${post.id}`}>
                    Engagements
                  </label>
                  <input
                    id={`er-p-eng-${post.id}`}
                    type="text"
                    inputMode="decimal"
                    className={inputClass}
                    value={post.engagements}
                    onChange={(e) => {
                      const posts = input.posts.map((p, idx) =>
                        idx === i
                          ? { ...p, engagements: e.target.value }
                          : p
                      );
                      set({ posts });
                    }}
                    aria-invalid={Boolean(errors[`post${i}Eng`])}
                  />
                  <FieldError message={errors[`post${i}Eng`]} />
                </div>
                <div>
                  <label
                    className={labelClass}
                    htmlFor={`er-p-reach-${post.id}`}
                  >
                    Reach
                  </label>
                  <input
                    id={`er-p-reach-${post.id}`}
                    type="text"
                    inputMode="decimal"
                    className={inputClass}
                    value={post.reach}
                    onChange={(e) => {
                      const posts = input.posts.map((p, idx) =>
                        idx === i ? { ...p, reach: e.target.value } : p
                      );
                      set({ posts });
                    }}
                    aria-invalid={Boolean(errors[`post${i}Reach`])}
                  />
                  <FieldError message={errors[`post${i}Reach`]} />
                </div>
                {result?.kind === 'average' &&
                result.postRates[i] != null ? (
                  <p className="text-[11px] text-muted-foreground">
                    Post ER:{' '}
                    {formatEngagementPercentage(result.postRates[i]!)}
                  </p>
                ) : null}
              </div>
            ))}
            <button
              type="button"
              className={btnClass}
              disabled={input.posts.length >= MAX_POSTS}
              onClick={() =>
                set({ posts: [...input.posts, createPost('', '')] })
              }
            >
              Add Post
            </button>
          </div>
        )}
      </div>

      <div className={outClass} aria-live="polite">
        <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          Your Engagement Rate
        </p>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter valid values to see the engagement rate.
          </p>
        ) : result.kind === 'single' ? (
          <>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {formatEngagementPercentage(result.ratePercent)}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Method: {result.modeLabel}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Engagements: {result.engagements.toLocaleString('en-US')} ·{' '}
              {result.denominatorLabel}:{' '}
              {result.denominator.toLocaleString('en-US')}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {result.formula}
            </p>
            <p className="mt-1 text-xs font-medium text-accent">
              {result.breakdown}
            </p>
          </>
        ) : (
          <>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {formatEngagementPercentage(result.averageRatePercent)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Arithmetic average of {result.postCount} post rates
            </p>
            <p className="mt-3 text-sm text-accent">
              Weighted ER:{' '}
              <strong>
                {formatEngagementPercentage(result.weightedRatePercent)}
              </strong>
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Posts: {result.postCount} · Total engagements:{' '}
              {result.totalEngagements.toLocaleString('en-US')} · Total reach:{' '}
              {result.totalReach.toLocaleString('en-US')}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {result.formula}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
