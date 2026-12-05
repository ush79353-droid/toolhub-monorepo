'use client';

import type { ReactNode } from 'react';
import { formatHours } from './calculation';
import {
  GUIDANCE_NOTE,
  INTERVIEW_ROUND_OPTIONS,
  TIME_UNITS,
  type InterviewRoundCount,
  type RecruitmentFieldErrors,
  type RecruitmentInput,
  type RecruitmentResult,
  type TimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitSelectClass =
  'h-11 shrink-0 rounded-r-lg border-l border-border bg-muted/30 px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent';

interface Props {
  input: RecruitmentInput;
  errors: RecruitmentFieldErrors;
  result: RecruitmentResult | null;
  onChange: (next: RecruitmentInput) => void;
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

function DurationField({
  id,
  label,
  value,
  unit,
  error,
  onValue,
  onUnit,
}: {
  id: string;
  label: string;
  value: string;
  unit: TimeUnit;
  error?: string;
  onValue: (v: string) => void;
  onUnit: (u: TimeUnit) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div
        className={`flex overflow-hidden rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
          error ? 'border-rose-400' : ''
        }`}
      >
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={value}
          onChange={(e) => onValue(e.target.value)}
          aria-invalid={Boolean(error)}
        />
        <select
          className={unitSelectClass}
          value={unit}
          onChange={(e) => onUnit(e.target.value as TimeUnit)}
          aria-label={`${label} unit`}
        >
          {TIME_UNITS.map((u) => (
            <option key={u.id} value={u.id}>
              {u.label}
            </option>
          ))}
        </select>
      </div>
      <FieldError message={error} />
    </div>
  );
}

function CountField({
  id,
  label,
  value,
  error,
  onValue,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onValue: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring"
        value={value}
        onChange={(e) => onValue(e.target.value)}
        aria-invalid={Boolean(error)}
      />
      <FieldError message={error} />
    </div>
  );
}

function OutField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={`${outClass} flex items-center`} aria-live="polite">
        {value}
      </div>
    </div>
  );
}

export function RecruitmentForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<RecruitmentInput>) =>
    onChange({ ...input, ...patch });

  const setRound = (
    index: number,
    patch: Partial<RecruitmentInput['rounds'][number]>
  ) => {
    const rounds = input.rounds.map((r, i) =>
      i === index ? { ...r, ...patch } : r
    );
    set({ rounds });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      <Section
        title="Screening"
        open={input.screeningOpen}
        onToggle={() => set({ screeningOpen: !input.screeningOpen })}
      >
        <DurationField
          id="rpd-skill"
          label="Skill screening time per applicant"
          value={input.skillTime}
          unit={input.skillTimeUnit}
          error={errors.skillTime}
          onValue={(skillTime) => set({ skillTime })}
          onUnit={(skillTimeUnit) => set({ skillTimeUnit })}
        />
        <CountField
          id="rpd-skill-n"
          label="Total applicants skill screened"
          value={input.skillApplicants}
          error={errors.skillApplicants}
          onValue={(skillApplicants) => set({ skillApplicants })}
        />
        <DurationField
          id="rpd-cv"
          label="CV screening time per applicant"
          value={input.cvTime}
          unit={input.cvTimeUnit}
          error={errors.cvTime}
          onValue={(cvTime) => set({ cvTime })}
          onUnit={(cvTimeUnit) => set({ cvTimeUnit })}
        />
        <CountField
          id="rpd-cv-n"
          label="Total applicants CV screened"
          value={input.cvApplicants}
          error={errors.cvApplicants}
          onValue={(cvApplicants) => set({ cvApplicants })}
        />
        <DurationField
          id="rpd-phone"
          label="Phone screening time per applicant"
          value={input.phoneTime}
          unit={input.phoneTimeUnit}
          error={errors.phoneTime}
          onValue={(phoneTime) => set({ phoneTime })}
          onUnit={(phoneTimeUnit) => set({ phoneTimeUnit })}
        />
        <CountField
          id="rpd-phone-n"
          label="Total applicants phone screened"
          value={input.phoneApplicants}
          error={errors.phoneApplicants}
          onValue={(phoneApplicants) => set({ phoneApplicants })}
        />
        <DurationField
          id="rpd-other"
          label="Other screening time per applicant"
          value={input.otherTime}
          unit={input.otherTimeUnit}
          error={errors.otherTime}
          onValue={(otherTime) => set({ otherTime })}
          onUnit={(otherTimeUnit) => set({ otherTimeUnit })}
        />
        <CountField
          id="rpd-other-n"
          label="Total applicants screened using other methods"
          value={input.otherApplicants}
          error={errors.otherApplicants}
          onValue={(otherApplicants) => set({ otherApplicants })}
        />
        <OutField
          label="Total screening time"
          value={result ? formatHours(result.screeningHours) : '—'}
        />
        <CountField
          id="rpd-screen-rec"
          label="Number of recruiters in screening"
          value={input.screeningRecruiters}
          error={errors.screeningRecruiters}
          onValue={(screeningRecruiters) => set({ screeningRecruiters })}
        />
        <OutField
          label="Hours required of each screening recruiter"
          value={
            result ? formatHours(result.screeningHoursPerRecruiter) : '—'
          }
        />
      </Section>

      <Section
        title="Interview"
        open={input.interviewOpen}
        onToggle={() => set({ interviewOpen: !input.interviewOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="rpd-rounds">
            How many rounds of interview?
          </label>
          <select
            id="rpd-rounds"
            className={selectClass}
            value={input.interviewRounds}
            onChange={(e) =>
              set({
                interviewRounds: Number(e.target.value) as InterviewRoundCount,
              })
            }
          >
            {INTERVIEW_ROUND_OPTIONS.map((o) => (
              <option key={o.count} value={o.count}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {Array.from({ length: input.interviewRounds }, (_, i) => {
          const round = input.rounds[i]!;
          return (
            <div
              key={i}
              className="space-y-3 rounded-lg border border-border bg-white/60 p-3"
            >
              <p className="text-xs font-semibold text-accent">
                Interview round #{i + 1}
              </p>
              <DurationField
                id={`rpd-int-${i}-dur`}
                label={`Interview #${i + 1} time per candidate`}
                value={round.duration}
                unit={round.durationUnit}
                error={errors[`round${i}Duration`]}
                onValue={(duration) => setRound(i, { duration })}
                onUnit={(durationUnit) => setRound(i, { durationUnit })}
              />
              <CountField
                id={`rpd-int-${i}-n`}
                label={`Total interviews in round #${i + 1}`}
                value={round.count}
                error={errors[`round${i}Count`]}
                onValue={(count) => setRound(i, { count })}
              />
            </div>
          );
        })}

        <OutField
          label="Total interview time"
          value={result ? formatHours(result.interviewHours) : '—'}
        />
        <CountField
          id="rpd-interviewers"
          label="Number of interviewers"
          value={input.interviewers}
          error={errors.interviewers}
          onValue={(interviewers) => set({ interviewers })}
        />
        <OutField
          label="Hours required of each interviewer"
          value={
            result ? formatHours(result.interviewHoursPerInterviewer) : '—'
          }
        />
      </Section>

      <Section
        title="Offer discussion"
        open={input.offerOpen}
        onToggle={() => set({ offerOpen: !input.offerOpen })}
      >
        <DurationField
          id="rpd-ref"
          label="Reference checking time per candidate"
          value={input.referenceTime}
          unit={input.referenceTimeUnit}
          error={errors.referenceTime}
          onValue={(referenceTime) => set({ referenceTime })}
          onUnit={(referenceTimeUnit) => set({ referenceTimeUnit })}
        />
        <DurationField
          id="rpd-offer"
          label="Offer discussion time per candidate"
          value={input.offerTime}
          unit={input.offerTimeUnit}
          error={errors.offerTime}
          onValue={(offerTime) => set({ offerTime })}
          onUnit={(offerTimeUnit) => set({ offerTimeUnit })}
        />
        <OutField
          label="Average time per candidate"
          value={
            result ? formatHours(result.averageHoursPerCandidate) : '—'
          }
        />
        <CountField
          id="rpd-offer-n"
          label="Number of candidates"
          value={input.offerCandidates}
          error={errors.offerCandidates}
          onValue={(offerCandidates) => set({ offerCandidates })}
        />
        <OutField
          label="Total offer discussion time"
          value={result ? formatHours(result.offerHours) : '—'}
        />
        <CountField
          id="rpd-offer-rec"
          label="Number of recruiters"
          value={input.offerRecruiters}
          error={errors.offerRecruiters}
          onValue={(offerRecruiters) => set({ offerRecruiters })}
        />
        <OutField
          label="Hours required of each offer recruiter"
          value={result ? formatHours(result.offerHoursPerRecruiter) : '—'}
        />
      </Section>

      <Section
        title="Total hours per recruiter"
        open={input.totalsOpen}
        onToggle={() => set({ totalsOpen: !input.totalsOpen })}
      >
        <OutField
          label="Screening time per recruiter"
          value={
            result ? formatHours(result.screeningHoursPerRecruiter) : '—'
          }
        />
        <OutField
          label="Interview time per interviewer"
          value={
            result ? formatHours(result.interviewHoursPerInterviewer) : '—'
          }
        />
        <OutField
          label="Offer discussion time per recruiter"
          value={result ? formatHours(result.offerHoursPerRecruiter) : '—'}
        />
        <OutField
          label="Combined allocated hours / person (sum of stages)"
          value={result ? formatHours(result.combinedHoursPerPerson) : '—'}
        />
        <OutField
          label="Total recruitment hours (all stages)"
          value={result ? formatHours(result.totalRecruitmentHours) : '—'}
        />
        {result ? (
          <ul className="space-y-1 text-xs text-muted-foreground">
            <li>
              Stage applicant counts sum: {result.totalApplicantsScreened}
            </li>
            <li>Interviews conducted: {result.totalInterviews}</li>
            <li>Offer-stage candidates: {result.offerCandidates}</li>
            <li>
              Staffing groups are separate—combined hours sum stage
              per-person figures.
            </li>
          </ul>
        ) : null}
      </Section>
    </div>
  );
}
