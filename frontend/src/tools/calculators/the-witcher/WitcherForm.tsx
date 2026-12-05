'use client';

import type { ReactNode } from 'react';
import {
  EXAMPLE_PATCH,
  PUBLICATION_ORDER_IDS,
  WITCHER_BOOKS,
  type DailyUnit,
  type ReadingOrder,
  type ReadingSpeed,
  type WitcherCalculatorInput,
  type WitcherFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

interface Props {
  input: WitcherCalculatorInput;
  errors: WitcherFieldErrors;
  onChange: (next: WitcherCalculatorInput) => void;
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

export function WitcherForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<WitcherCalculatorInput>) =>
    onChange({ ...input, ...patch });

  const applyOrder = (order: ReadingOrder) => {
    if (order === 'short-stories') {
      set({
        readingOrder: order,
        selectedBookIds: WITCHER_BOOKS.filter(
          (b) => b.category === 'short-stories'
        ).map((b) => b.id),
      });
      return;
    }
    if (order === 'main-saga') {
      set({
        readingOrder: order,
        selectedBookIds: WITCHER_BOOKS.filter(
          (b) => b.category === 'main-saga'
        ).map((b) => b.id),
      });
      return;
    }
    if (order === 'publication' || order === 'chronological') {
      set({
        readingOrder: order,
        selectedBookIds: [...PUBLICATION_ORDER_IDS],
      });
      return;
    }
    set({ readingOrder: order });
  };

  const toggleBook = (id: string) => {
    const selected = input.selectedBookIds.includes(id)
      ? input.selectedBookIds.filter((x) => x !== id)
      : [...input.selectedBookIds, id];
    const completedBookIds = input.completedBookIds.filter((x) =>
      selected.includes(x)
    );
    const customBookOrder = input.customBookOrder.filter((x) =>
      selected.includes(x)
    );
    for (const sid of selected) {
      if (!customBookOrder.includes(sid)) customBookOrder.push(sid);
    }
    set({
      selectedBookIds: selected,
      completedBookIds,
      customBookOrder,
      readingOrder: 'custom',
    });
  };

  const moveCustom = (id: string, dir: -1 | 1) => {
    const order = [...input.customBookOrder];
    const i = order.indexOf(id);
    if (i < 0) return;
    const j = i + dir;
    if (j < 0 || j >= order.length) return;
    [order[i], order[j]] = [order[j]!, order[i]!];
    set({ customBookOrder: order, readingOrder: 'custom' });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Unofficial fan reading planner for The Witcher books. Not affiliated with
        the author, publishers, game studios, or streaming adaptations. Page
        counts are editable estimates.
      </p>

      <button
        type="button"
        className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
        onClick={() =>
          onChange({
            ...input,
            ...EXAMPLE_PATCH,
            startDate: input.startDate || createToday(),
          })
        }
      >
        Load example (3 books · 2 min/page · 60 min/day)
      </button>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          What would you like to explore?
        </p>
        <button
          type="button"
          className="mt-2 h-11 w-full rounded-lg border border-accent bg-accent/10 text-sm font-medium text-accent"
          aria-pressed
        >
          Books
        </button>
        <p className={hintClass}>
          Video-game mode is not included—book reading estimates only.
        </p>
      </div>

      <Section
        title="Reading preferences"
        open={input.prefsOpen}
        onToggle={() => set({ prefsOpen: !input.prefsOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="witcher-start">
            When will you start reading?
          </label>
          <input
            id="witcher-start"
            type="date"
            className={inputClass}
            value={input.startDate}
            onChange={(e) => set({ startDate: e.target.value })}
          />
          {errors.startDate ? (
            <p className="mt-1 text-xs text-destructive">{errors.startDate}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="witcher-speed">
            Reading speed
          </label>
          <select
            id="witcher-speed"
            className={inputClass}
            value={input.readingSpeed}
            onChange={(e) =>
              set({ readingSpeed: e.target.value as ReadingSpeed })
            }
          >
            <option value="slow">Slow (4 min/page)</option>
            <option value="normal">Normal (2 min/page)</option>
            <option value="fast">Fast (1 min/page)</option>
            <option value="custom">Custom</option>
          </select>
          <p className={hintClass}>
            Planning assumptions—not universal reading standards.
          </p>
        </div>

        {input.readingSpeed === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="witcher-mpp">
              Minutes per page
            </label>
            <input
              id="witcher-mpp"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.customMinutesPerPage}
              onChange={(e) => set({ customMinutesPerPage: e.target.value })}
            />
            {errors.customMinutesPerPage ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.customMinutesPerPage}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
          <div>
            <label className={labelClass} htmlFor="witcher-daily">
              Daily reading time
            </label>
            <input
              id="witcher-daily"
              type="number"
              min={0}
              step="any"
              className={inputClass}
              value={input.dailyReading}
              onChange={(e) => set({ dailyReading: e.target.value })}
            />
            {errors.dailyReading ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.dailyReading}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="witcher-daily-unit">
              Unit
            </label>
            <select
              id="witcher-daily-unit"
              className={inputClass}
              value={input.dailyReadingUnit}
              onChange={(e) =>
                set({ dailyReadingUnit: e.target.value as DailyUnit })
              }
            >
              <option value="minutes">Minutes</option>
              <option value="hours">Hours</option>
            </select>
          </div>
        </div>

        <div>
          <p className={labelClass}>Reading days</p>
          <div className="flex flex-wrap gap-2">
            {WEEKDAYS.map((label, i) => (
              <label
                key={label}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-2 py-1.5 text-xs text-accent"
              >
                <input
                  type="checkbox"
                  checked={input.readingWeekdays[i]}
                  onChange={() => {
                    const next = [...input.readingWeekdays];
                    next[i] = !next[i];
                    set({ readingWeekdays: next });
                  }}
                />
                {label}
              </label>
            ))}
          </div>
          {errors.weekdays ? (
            <p className="mt-1 text-xs text-destructive">{errors.weekdays}</p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="witcher-breaks">
            Extra break days (after plan)
          </label>
          <input
            id="witcher-breaks"
            type="number"
            min={0}
            step={1}
            className={inputClass}
            value={input.breakDays}
            onChange={(e) => set({ breakDays: e.target.value })}
          />
          {errors.breakDays ? (
            <p className="mt-1 text-xs text-destructive">{errors.breakDays}</p>
          ) : null}
        </div>
      </Section>

      <Section
        title="Choose your reading order"
        open={input.booksOpen}
        onToggle={() => set({ booksOpen: !input.booksOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="witcher-order">
            Reading order
          </label>
          <select
            id="witcher-order"
            className={inputClass}
            value={input.readingOrder}
            onChange={(e) => applyOrder(e.target.value as ReadingOrder)}
          >
            <option value="publication">
              Publication / intended English reading order
            </option>
            <option value="chronological">
              Common chronological suggestion
            </option>
            <option value="short-stories">Short stories only</option>
            <option value="main-saga">Main saga only</option>
            <option value="custom">Custom selection</option>
          </select>
          <p className={hintClass}>
            Polish first-publication years differ from English release dates.
            Chronology of overlapping stories is debated—treat chronological as
            a suggestion.
          </p>
        </div>

        <ul className="space-y-2">
          {WITCHER_BOOKS.map((b) => {
            const on = input.selectedBookIds.includes(b.id);
            const done = input.completedBookIds.includes(b.id);
            return (
              <li
                key={b.id}
                className="rounded-lg border border-border bg-white px-3 py-2"
              >
                <label className="flex items-start gap-2 text-sm text-accent">
                  <input
                    type="checkbox"
                    className="mt-1"
                    checked={on}
                    onChange={() => toggleBook(b.id)}
                  />
                  <span className="flex-1">
                    <span className="font-medium">{b.title}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {b.category} · PL ~{b.originalPublicationYear} · est.{' '}
                      {b.estimatedPages} pages
                    </span>
                  </span>
                </label>
                {on ? (
                  <div className="mt-2 grid gap-2 sm:grid-cols-[1fr_auto]">
                    <div>
                      <label
                        className={labelClass}
                        htmlFor={`witcher-pages-${b.id}`}
                      >
                        Pages (your edition)
                      </label>
                      <input
                        id={`witcher-pages-${b.id}`}
                        type="number"
                        min={0}
                        step={1}
                        className={inputClass}
                        value={input.bookPages[b.id] ?? ''}
                        onChange={(e) =>
                          set({
                            bookPages: {
                              ...input.bookPages,
                              [b.id]: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                    <label className="mt-6 inline-flex items-center gap-2 text-xs text-accent">
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => {
                          const completedBookIds = done
                            ? input.completedBookIds.filter((x) => x !== b.id)
                            : [...input.completedBookIds, b.id];
                          set({ completedBookIds });
                        }}
                      />
                      Completed
                    </label>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
        {errors.books ? (
          <p className="text-xs text-destructive">{errors.books}</p>
        ) : null}

        {input.readingOrder === 'custom' ? (
          <div>
            <p className={labelClass}>Custom order</p>
            <ul className="space-y-1">
              {input.customBookOrder
                .filter((id) => input.selectedBookIds.includes(id))
                .map((id) => {
                  const b = WITCHER_BOOKS.find((x) => x.id === id);
                  if (!b) return null;
                  return (
                    <li
                      key={id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-border bg-white px-2 py-1.5 text-sm"
                    >
                      <span>{b.title}</span>
                      <span className="flex gap-1">
                        <button
                          type="button"
                          className="rounded border border-border px-2 py-0.5 text-xs"
                          onClick={() => moveCustom(id, -1)}
                        >
                          Up
                        </button>
                        <button
                          type="button"
                          className="rounded border border-border px-2 py-0.5 text-xs"
                          onClick={() => moveCustom(id, 1)}
                        >
                          Down
                        </button>
                      </span>
                    </li>
                  );
                })}
            </ul>
          </div>
        ) : null}
      </Section>

      <Section
        title="Progress already completed"
        open={input.progressOpen}
        onToggle={() => set({ progressOpen: !input.progressOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="witcher-partial">
            Pages already read in current book
          </label>
          <input
            id="witcher-partial"
            type="number"
            min={0}
            step={1}
            className={inputClass}
            value={input.currentBookPagesRead}
            onChange={(e) => set({ currentBookPagesRead: e.target.value })}
          />
          {errors.currentBookPagesRead ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.currentBookPagesRead}
            </p>
          ) : null}
          <p className={hintClass}>
            Applied to the first incomplete book in your order. Mark finished
            books with the Completed checkbox.
          </p>
        </div>
      </Section>
    </div>
  );
}

function createToday(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
