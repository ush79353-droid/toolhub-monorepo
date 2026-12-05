'use client';

import {
  CATEGORIES,
  GUIDANCE_NOTE,
  categoryById,
  type NewYearsResolutionsInput,
  type NewYearsResolutionsResult,
  type PlanningMode,
  type ResolutionCategoryId,
  type ResolutionsFieldErrors,
} from './types';
import { formatAmount } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: NewYearsResolutionsInput;
  errors: ResolutionsFieldErrors;
  result: NewYearsResolutionsResult | null;
  onChange: (next: NewYearsResolutionsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

export function NewYearsResolutionsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const cat = categoryById(input.categoryId);

  const patch = (partial: Partial<NewYearsResolutionsInput>) =>
    onChange({ ...input, ...partial });

  const onCategory = (id: ResolutionCategoryId) => {
    const next = categoryById(id);
    patch({
      categoryId: id,
      unit: next.defaultUnit,
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div>
        <h3 className="text-sm font-semibold text-accent">
          New Year&apos;s Resolution Planner
        </h3>
      </div>

      <div>
        <label className={labelClass} htmlFor="nyr-category">
          Resolution category
        </label>
        <select
          id="nyr-category"
          className={selectClass}
          value={input.categoryId}
          onChange={(e) => onCategory(e.target.value as ResolutionCategoryId)}
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <FieldError message={errors.categoryId} />
      </div>

      <div>
        <label className={labelClass} htmlFor="nyr-name">
          Resolution name
        </label>
        <input
          id="nyr-name"
          type="text"
          className={inputClass}
          value={input.name}
          placeholder="Enter your resolution"
          onChange={(e) => patch({ name: e.target.value })}
          aria-invalid={Boolean(errors.name)}
          autoComplete="off"
        />
        <FieldError message={errors.name} />
      </div>

      <div>
        <label className={labelClass} htmlFor="nyr-desc">
          Goal description (optional)
        </label>
        <textarea
          id="nyr-desc"
          rows={2}
          className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
          value={input.description}
          onChange={(e) => patch({ description: e.target.value })}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="nyr-start">
            {cat.startLabel}
          </label>
          <input
            id="nyr-start"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.startValue}
            onChange={(e) => patch({ startValue: e.target.value })}
            aria-invalid={Boolean(errors.startValue)}
            autoComplete="off"
          />
          <FieldError message={errors.startValue} />
        </div>
        <div>
          <label className={labelClass} htmlFor="nyr-target">
            {cat.targetLabel}
          </label>
          <input
            id="nyr-target"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.targetValue}
            onChange={(e) => patch({ targetValue: e.target.value })}
            aria-invalid={Boolean(errors.targetValue)}
            autoComplete="off"
          />
          <FieldError message={errors.targetValue} />
        </div>
        <div>
          <label className={labelClass} htmlFor="nyr-current">
            {cat.progressLabel}
          </label>
          <input
            id="nyr-current"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.currentValue}
            onChange={(e) => patch({ currentValue: e.target.value })}
            aria-invalid={Boolean(errors.currentValue)}
            autoComplete="off"
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Leave blank to use the starting value.
          </p>
          <FieldError message={errors.currentValue} />
        </div>
        <div>
          <label className={labelClass} htmlFor="nyr-unit">
            Unit
          </label>
          <input
            id="nyr-unit"
            type="text"
            className={inputClass}
            value={input.unit}
            onChange={(e) => patch({ unit: e.target.value })}
            aria-invalid={Boolean(errors.unit)}
            autoComplete="off"
          />
          <p className="mt-1 text-xs text-muted-foreground">{cat.unitHint}</p>
          <FieldError message={errors.unit} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="nyr-start-date">
            Start date
          </label>
          <input
            id="nyr-start-date"
            type="date"
            className={inputClass}
            value={input.startDate}
            onChange={(e) => patch({ startDate: e.target.value })}
            aria-invalid={Boolean(errors.startDate)}
          />
          <FieldError message={errors.startDate} />
        </div>
        <div>
          <label className={labelClass} htmlFor="nyr-end-date">
            Target completion date
          </label>
          <input
            id="nyr-end-date"
            type="date"
            className={inputClass}
            value={input.endDate}
            onChange={(e) => patch({ endDate: e.target.value })}
            aria-invalid={Boolean(errors.endDate)}
          />
          <FieldError message={errors.endDate} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="nyr-plan">
          Planning method
        </label>
        <select
          id="nyr-plan"
          className={selectClass}
          value={input.planningMode}
          onChange={(e) =>
            patch({ planningMode: e.target.value as PlanningMode })
          }
        >
          <option value="simple">Simple goal planning (monthly schedule)</option>
          <option value="daily">Daily target planning</option>
          <option value="weekly">Weekly target planning</option>
          <option value="monthly">Monthly target planning</option>
        </select>
        <p className="mt-1 text-xs text-muted-foreground">
          Changes the schedule breakdown; daily/weekly/monthly pace always shown.
        </p>
        <FieldError message={errors.planningMode} />
      </div>

      <div className={outClass} aria-live="polite">
        {result ? (
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground">Goal summary</p>
              <p className="mt-0.5 text-base font-semibold text-primary">
                {result.name}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {result.summaryText}
              </p>
            </div>
            <div className="space-y-0">
              <Stat label="Category" value={result.categoryLabel} />
              <Stat
                label="Goal difference"
                value={formatAmount(result.goalDifference, result.unit)}
              />
              <Stat
                label="Remaining"
                value={formatAmount(result.remainingAmount, result.unit)}
              />
              <Stat
                label="Time left"
                value={`${result.remainingDays} d · ${result.remainingWeeks} wk · ${result.remainingMonths} mo`}
              />
              <Stat
                label="Daily target"
                value={formatAmount(result.dailyTarget, result.unit)}
              />
              <Stat
                label="Weekly target"
                value={formatAmount(result.weeklyTarget, result.unit)}
              />
              <Stat
                label="Monthly target"
                value={formatAmount(result.monthlyTarget, result.unit)}
              />
              <Stat
                label="Planned completion"
                value={result.endDateLabel}
              />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span className="tabular-nums">
                  {result.progressPercent}%
                </span>
              </div>
              <div
                className="h-2.5 overflow-hidden rounded-full bg-muted"
                role="progressbar"
                aria-valuenow={result.progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width]"
                  style={{ width: `${result.progressPercent}%` }}
                />
              </div>
            </div>
            {result.schedule.length > 0 ? (
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full min-w-[16rem] text-left text-xs">
                  <thead className="bg-muted/40">
                    <tr>
                      <th className="px-2 py-1.5 font-semibold text-accent">
                        Period
                      </th>
                      <th className="px-2 py-1.5 font-semibold text-accent">
                        Target
                      </th>
                      <th className="px-2 py-1.5 font-semibold text-accent">
                        Cumulative
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.schedule.map((row) => (
                      <tr key={row.index} className="border-t border-border/60">
                        <td className="px-2 py-1 text-muted-foreground">
                          {row.label}
                        </td>
                        <td className="px-2 py-1 tabular-nums text-accent">
                          {formatAmount(row.periodTarget, result.unit)}
                        </td>
                        <td className="px-2 py-1 tabular-nums text-accent">
                          {formatAmount(row.cumulative, result.unit)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter valid goal details to see your plan.
          </p>
        )}
      </div>
    </div>
  );
}
