/**
 * Pure Star Wars marathon planning engine.
 */

import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import {
  EPISODE_ORDER_IDS,
  MACHETE_ORDER_IDS,
  STAR_WARS_CATALOG,
  getContentById,
  isMovieLike,
  isSeries,
  type StarWarsContent,
} from './catalog';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type BreakPolicy,
  type ContentBreakdownRow,
  type ContentPreset,
  type DailyUnit,
  type MarathonMode,
  type ScheduleRow,
  type StarWarsMarathonResult,
  type ViewingOrder,
} from './types';

export function roundN(n: number, digits = 2): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function toMinutes(value: number, unit: DailyUnit): number {
  if (!Number.isFinite(value)) return NaN;
  return unit === 'hours' ? value * 60 : value;
}

export function formatMinutes(total: number): string {
  if (!Number.isFinite(total)) return '—';
  const m = Math.round(total);
  const d = Math.floor(m / (60 * 24));
  const h = Math.floor((m % (60 * 24)) / 60);
  const rem = m % 60;
  const parts: string[] = [];
  if (d > 0) parts.push(`${d}d`);
  if (h > 0) parts.push(`${h}h`);
  if (rem > 0 || parts.length === 0) parts.push(`${rem}m`);
  return parts.join(' ');
}

export function weekdayIndex(isoDate: string): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!m) return -1;
  const utc = new Date(
    Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  );
  return utc.getUTCDay();
}

export function completionAfterSessions(
  startIso: string,
  sessions: number,
  weekdays: boolean[]
): { completionDate: string; calendarDays: number } | null {
  if (!(sessions > 0) || !Number.isFinite(sessions)) return null;
  if (!weekdays.some(Boolean)) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startIso)) return null;

  let remaining = Math.ceil(sessions);
  let cursor = startIso;
  let calendarDays = 0;
  const maxGuard = remaining * 14 + 400;

  for (let i = 0; i < maxGuard && remaining > 0; i++) {
    const wd = weekdayIndex(cursor);
    if (wd >= 0 && weekdays[wd]) {
      remaining -= 1;
      if (remaining === 0) {
        return { completionDate: cursor, calendarDays: calendarDays + 1 };
      }
    }
    cursor = addDaysToIsoDate(cursor, 1);
    calendarDays += 1;
  }
  return null;
}

export function addMinutesToDateTime(
  isoDate: string,
  hhmm: string,
  addMinutes: number
): string {
  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  const tm = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!dm || !tm) return '';
  const utc = Date.UTC(
    Number(dm[1]),
    Number(dm[2]) - 1,
    Number(dm[3]),
    Number(tm[1]),
    Number(tm[2]),
    0
  );
  const end = new Date(utc + addMinutes * 60_000);
  const y = String(end.getUTCFullYear()).padStart(4, '0');
  const mo = String(end.getUTCMonth() + 1).padStart(2, '0');
  const d = String(end.getUTCDate()).padStart(2, '0');
  const h = String(end.getUTCHours()).padStart(2, '0');
  const mi = String(end.getUTCMinutes()).padStart(2, '0');
  return `${y}-${mo}-${d} ${h}:${mi} UTC`;
}

export function idsForPreset(preset: ContentPreset): string[] {
  switch (preset) {
    case 'skywalker':
      return STAR_WARS_CATALOG.filter((c) => c.episodeNumber != null).map(
        (c) => c.id
      );
    case 'all-movies':
      return STAR_WARS_CATALOG.filter(
        (c) => c.type === 'movie' || c.type === 'animated-movie'
      ).map((c) => c.id);
    case 'movies-plus-clone-wars-film':
      return STAR_WARS_CATALOG.filter(
        (c) =>
          c.type === 'movie' ||
          c.type === 'animated-movie' ||
          c.id === 'clone-wars-film'
      ).map((c) => c.id);
    case 'live-action-series':
      return STAR_WARS_CATALOG.filter(
        (c) => c.type === 'live-action-series'
      ).map((c) => c.id);
    case 'animated-series':
      return STAR_WARS_CATALOG.filter((c) => c.type === 'animated-series').map(
        (c) => c.id
      );
    case 'all-content':
      return STAR_WARS_CATALOG.map((c) => c.id);
    case 'custom':
    default:
      return [];
  }
}

export function resolveOrder(
  selected: string[],
  viewingOrder: ViewingOrder,
  customOrder: string[]
): string[] {
  const set = new Set(selected);
  const appendMissing = (ordered: string[]) => {
    for (const id of selected) {
      if (!ordered.includes(id)) ordered.push(id);
    }
    return ordered;
  };

  if (viewingOrder === 'custom') {
    return appendMissing(customOrder.filter((id) => set.has(id)));
  }

  if (viewingOrder === 'episode') {
    return appendMissing(
      EPISODE_ORDER_IDS.filter((id) => set.has(id)).map(String)
    );
  }

  if (viewingOrder === 'machete') {
    return appendMissing(
      MACHETE_ORDER_IDS.filter((id) => set.has(id)).map(String)
    );
  }

  if (viewingOrder === 'chronological') {
    const items = STAR_WARS_CATALOG.filter((c) => set.has(c.id)).slice();
    items.sort(
      (a, b) =>
        a.timelineOrder - b.timelineOrder ||
        a.releaseYear - b.releaseYear ||
        a.title.localeCompare(b.title)
    );
    return items.map((c) => c.id);
  }

  // release
  const items = STAR_WARS_CATALOG.filter((c) => set.has(c.id)).slice();
  items.sort(
    (a, b) =>
      a.releaseYear - b.releaseYear ||
      a.timelineOrder - b.timelineOrder ||
      a.title.localeCompare(b.title)
  );
  return items.map((c) => c.id);
}

export function calculateBreakMinutes(
  contentMinutes: number,
  titleCount: number,
  policy: BreakPolicy,
  breakDuration: number,
  breakInterval: number
): number {
  const dur = Math.max(0, breakDuration);
  if (policy === 'none' || dur === 0 || titleCount <= 0) return 0;
  if (policy === 'between-titles') {
    return Math.max(0, titleCount - 1) * dur;
  }
  // interval: max(0, ceil(watch/interval) - 1) * duration
  if (!(breakInterval > 0) || !(contentMinutes > 0)) return 0;
  const count = Math.max(0, Math.ceil(contentMinutes / breakInterval) - 1);
  return count * dur;
}

export function calculateTotalRuntime(
  orderedIds: string[],
  runtimes: Record<string, number>
): {
  contentMinutes: number;
  movieCount: number;
  seriesCount: number;
  episodeCount: number;
  hasEstimated: boolean;
  rows: Omit<ContentBreakdownRow, 'completed' | 'orderIndex'>[];
  warnings: string[];
} {
  const warnings: string[] = [];
  const rows: Omit<ContentBreakdownRow, 'completed' | 'orderIndex'>[] = [];
  let contentMinutes = 0;
  let movieCount = 0;
  let seriesCount = 0;
  let episodeCount = 0;
  let hasEstimated = false;
  const seen = new Set<string>();

  for (const id of orderedIds) {
    if (seen.has(id)) {
      warnings.push(`Skipped duplicate id in order: ${id}`);
      continue;
    }
    seen.add(id);
    const def = getContentById(id);
    if (!def) {
      warnings.push(`Unknown content id: ${id}`);
      continue;
    }
    const runtime = runtimes[id];
    if (!(runtime > 0)) {
      warnings.push(`Missing runtime for ${def.title}`);
      continue;
    }
    contentMinutes += runtime;
    if (def.runtimeIsEstimate) hasEstimated = true;
    if (isMovieLike(def)) movieCount += 1;
    if (isSeries(def)) {
      seriesCount += 1;
      episodeCount += def.episodeCount ?? 0;
    }
    rows.push({
      id,
      title: def.title,
      runtimeMinutes: runtime,
      runtimeIsEstimate: def.runtimeIsEstimate,
      type: def.type,
    });
  }

  return {
    contentMinutes: roundN(contentMinutes, 2),
    movieCount,
    seriesCount,
    episodeCount,
    hasEstimated,
    rows,
    warnings,
  };
}

/**
 * Continuous mode: one long session with breaks; optional sleep nights if
 * elapsed content+breaks exceeds a waking budget (24h − sleep).
 */
export function calculateContinuousElapsed(args: {
  contentMinutes: number;
  breakMinutes: number;
  includeSleep: boolean;
  sleepMinutesPerNight: number;
}): { elapsedMinutes: number; sleepMinutes: number; nights: number } {
  const base = args.contentMinutes + args.breakMinutes;
  if (!args.includeSleep || !(args.sleepMinutesPerNight > 0)) {
    return { elapsedMinutes: base, sleepMinutes: 0, nights: 0 };
  }
  const wake = Math.max(1, 24 * 60 - args.sleepMinutesPerNight);
  // Nights between wake blocks: ceil(base / wake) - 1
  const blocks = Math.max(1, Math.ceil(base / wake));
  const nights = Math.max(0, blocks - 1);
  const sleepMinutes = nights * args.sleepMinutesPerNight;
  return {
    elapsedMinutes: base + sleepMinutes,
    sleepMinutes,
    nights,
  };
}

export function buildDailySchedule(args: {
  orderedIds: string[];
  runtimes: Record<string, number>;
  breakPolicy: BreakPolicy;
  breakDuration: number;
  startDate: string;
  dailyWatchMinutes: number;
  weekdays: boolean[];
  keepTitlesIntact: boolean;
}): ScheduleRow[] {
  const schedule: ScheduleRow[] = [];
  if (
    !(args.dailyWatchMinutes > 0) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(args.startDate) ||
    !args.weekdays.some(Boolean)
  ) {
    return schedule;
  }

  let dayIndex = 0;
  let cursor = args.startDate;
  let remainingCapacity = 0;
  const maxDays = 5000;

  const advanceToEligibleDay = () => {
    for (let g = 0; g < maxDays; g++) {
      const wd = weekdayIndex(cursor);
      if (wd >= 0 && args.weekdays[wd]) {
        dayIndex += 1;
        remainingCapacity = args.dailyWatchMinutes;
        return true;
      }
      cursor = addDaysToIsoDate(cursor, 1);
    }
    return false;
  };

  if (!advanceToEligibleDay()) return schedule;

  const pushBreak = () => {
    if (args.breakPolicy !== 'between-titles' || !(args.breakDuration > 0)) {
      return;
    }
    if (remainingCapacity < args.breakDuration) {
      cursor = addDaysToIsoDate(cursor, 1);
      if (!advanceToEligibleDay()) return;
    }
    schedule.push({
      dayIndex,
      date: cursor,
      title: 'Break',
      contentId: '__break__',
      durationMinutes: args.breakDuration,
      kind: 'break',
    });
    remainingCapacity -= args.breakDuration;
  };

  for (let i = 0; i < args.orderedIds.length; i++) {
    const id = args.orderedIds[i];
    const def = getContentById(id);
    let left = args.runtimes[id] ?? 0;
    if (!def || !(left > 0)) continue;

    if (i > 0) pushBreak();

    while (left > 0) {
      if (remainingCapacity <= 0) {
        cursor = addDaysToIsoDate(cursor, 1);
        if (!advanceToEligibleDay()) return schedule;
      }

      if (args.keepTitlesIntact && left > remainingCapacity) {
        // Move whole title to a day that can hold it, or largest capacity day.
        if (left > args.dailyWatchMinutes) {
          // Title longer than a day — must split.
        } else {
          cursor = addDaysToIsoDate(cursor, 1);
          if (!advanceToEligibleDay()) return schedule;
          continue;
        }
      }

      const chunk = Math.min(left, remainingCapacity);
      schedule.push({
        dayIndex,
        date: cursor,
        title:
          chunk < (args.runtimes[id] ?? 0)
            ? `${def.title} (part)`
            : def.title,
        contentId: id,
        durationMinutes: chunk,
        kind: 'content',
      });
      left -= chunk;
      remainingCapacity -= chunk;
    }
  }

  return schedule;
}

export function calculateProgress(
  orderedIds: string[],
  runtimes: Record<string, number>,
  completedIds: string[]
): {
  completedMinutes: number;
  remainingMinutes: number;
  progressPercent: number;
} {
  const done = new Set(completedIds);
  let total = 0;
  let completed = 0;
  for (const id of orderedIds) {
    const m = runtimes[id] ?? 0;
    if (!(m > 0)) continue;
    total += m;
    if (done.has(id)) completed += m;
  }
  const remaining = Math.max(0, total - completed);
  const progressPercent =
    total <= 0 ? 0 : Math.min(100, Math.max(0, (completed / total) * 100));
  return {
    completedMinutes: roundN(completed, 2),
    remainingMinutes: roundN(remaining, 2),
    progressPercent: roundN(progressPercent, 1),
  };
}

export function calculateStarWarsMarathon(args: {
  selectedIds: string[];
  viewingOrder: ViewingOrder;
  customOrder: string[];
  runtimes: Record<string, number>;
  mode: MarathonMode;
  dailyWatchMinutes: number;
  startDate: string;
  startTime: string;
  weekdays: boolean[];
  breakPolicy: BreakPolicy;
  breakDuration: number;
  breakInterval: number;
  includeSleep: boolean;
  sleepMinutes: number;
  keepTitlesIntact: boolean;
  completedIds: string[];
}): StarWarsMarathonResult {
  const warnings: string[] = [];
  const orderedIds = resolveOrder(
    args.selectedIds,
    args.viewingOrder,
    args.customOrder
  );

  const totals = calculateTotalRuntime(orderedIds, args.runtimes);
  warnings.push(...totals.warnings);

  if (orderedIds.length === 0 || totals.contentMinutes <= 0) {
    return {
      orderedIds,
      contentMinutes: 0,
      breakMinutes: 0,
      sleepMinutes: 0,
      elapsedMinutes: 0,
      selectedMovieCount: 0,
      selectedSeriesCount: 0,
      selectedEpisodeCount: 0,
      hasEstimatedRuntimes: false,
      requiredViewingDays: null,
      completionDate: null,
      completionDateTime: null,
      dailyWatchMinutes: roundN(args.dailyWatchMinutes, 2),
      progressPercent: 0,
      completedMinutes: 0,
      remainingMinutes: 0,
      rows: [],
      schedule: [],
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
      warnings: ['Select at least one title with a positive runtime.'],
    };
  }

  const breakMinutes = calculateBreakMinutes(
    totals.contentMinutes,
    totals.rows.length,
    args.breakPolicy,
    args.breakDuration,
    args.breakInterval
  );

  let sleepMinutes = 0;
  let elapsedMinutes = totals.contentMinutes + breakMinutes;
  let requiredViewingDays: number | null = null;
  let completionDate: string | null = null;
  let completionDateTime: string | null = null;
  let schedule: ScheduleRow[] = [];

  if (args.mode === 'continuous') {
    const cont = calculateContinuousElapsed({
      contentMinutes: totals.contentMinutes,
      breakMinutes,
      includeSleep: args.includeSleep,
      sleepMinutesPerNight: args.sleepMinutes,
    });
    sleepMinutes = cont.sleepMinutes;
    elapsedMinutes = cont.elapsedMinutes;
    requiredViewingDays = 1;
    if (/^\d{4}-\d{2}-\d{2}$/.test(args.startDate)) {
      completionDateTime = addMinutesToDateTime(
        args.startDate,
        args.startTime,
        elapsedMinutes
      );
      completionDate = completionDateTime.slice(0, 10) || args.startDate;
      // Simple continuous schedule: all titles day 1 with optional break rows
      let dayMins = 0;
      for (let i = 0; i < orderedIds.length; i++) {
        const id = orderedIds[i];
        const def = getContentById(id);
        const rt = args.runtimes[id] ?? 0;
        if (!def || !(rt > 0)) continue;
        if (i > 0 && args.breakPolicy === 'between-titles' && args.breakDuration > 0) {
          schedule.push({
            dayIndex: 1,
            date: args.startDate,
            title: 'Break',
            contentId: '__break__',
            durationMinutes: args.breakDuration,
            kind: 'break',
          });
          dayMins += args.breakDuration;
        }
        schedule.push({
          dayIndex: 1,
          date: args.startDate,
          title: def.title,
          contentId: id,
          durationMinutes: rt,
          kind: 'content',
        });
        dayMins += rt;
      }
      void dayMins;
    }
  } else {
    if (!(args.dailyWatchMinutes > 0)) {
      warnings.push(
        'Daily watching time must be greater than zero for a multi-day plan.'
      );
    } else {
      const marathonBlock = totals.contentMinutes + breakMinutes;
      requiredViewingDays = Math.ceil(marathonBlock / args.dailyWatchMinutes);
      const done = completionAfterSessions(
        args.startDate,
        requiredViewingDays,
        args.weekdays
      );
      if (done) {
        completionDate = done.completionDate;
        const lastDayMinutes =
          marathonBlock -
          (requiredViewingDays - 1) * args.dailyWatchMinutes;
        completionDateTime = addMinutesToDateTime(
          done.completionDate,
          args.startTime,
          Math.max(0, lastDayMinutes)
        );
      } else {
        warnings.push(
          'Could not schedule viewing days with the selected weekdays.'
        );
      }
      schedule = buildDailySchedule({
        orderedIds,
        runtimes: args.runtimes,
        breakPolicy: args.breakPolicy,
        breakDuration: args.breakDuration,
        startDate: args.startDate,
        dailyWatchMinutes: args.dailyWatchMinutes,
        weekdays: args.weekdays,
        keepTitlesIntact: args.keepTitlesIntact,
      });
    }
    elapsedMinutes = totals.contentMinutes + breakMinutes;
  }

  if (args.viewingOrder === 'machete') {
    warnings.push(
      'Machete order is a fan preference (IV→V→II→III→VI) that skips Episode I—not an official Lucasfilm sequence.'
    );
  }
  if (args.viewingOrder === 'chronological') {
    warnings.push(
      'Chronological order here is a simplified title-level list for planning—not a verified scene-by-scene chronology.'
    );
  }
  if (totals.hasEstimated) {
    warnings.push(
      'One or more selected series use estimated total runtimes. Treat finish dates as approximate.'
    );
  }

  const progress = calculateProgress(
    orderedIds,
    args.runtimes,
    args.completedIds
  );

  const rows: ContentBreakdownRow[] = totals.rows.map((r, idx) => ({
    ...r,
    orderIndex: idx + 1,
    completed: args.completedIds.includes(r.id),
  }));

  return {
    orderedIds,
    contentMinutes: totals.contentMinutes,
    breakMinutes: roundN(breakMinutes, 2),
    sleepMinutes: roundN(sleepMinutes, 2),
    elapsedMinutes: roundN(elapsedMinutes, 2),
    selectedMovieCount: totals.movieCount,
    selectedSeriesCount: totals.seriesCount,
    selectedEpisodeCount: totals.episodeCount,
    hasEstimatedRuntimes: totals.hasEstimated,
    requiredViewingDays,
    completionDate,
    completionDateTime,
    dailyWatchMinutes: roundN(args.dailyWatchMinutes, 2),
    progressPercent: progress.progressPercent,
    completedMinutes: progress.completedMinutes,
    remainingMinutes: progress.remainingMinutes,
    rows,
    schedule,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    warnings,
  };
}

export function formatResultSummary(
  result: StarWarsMarathonResult,
  pageUrl: string
): string {
  return [
    'Star Wars Marathon Calculator',
    'Omega Calculators',
    '',
    `Titles: ${result.rows.length} (${result.selectedMovieCount} movies, ${result.selectedSeriesCount} series)`,
    `Watch time: ${formatMinutes(result.contentMinutes)}`,
    `Breaks: ${formatMinutes(result.breakMinutes)}`,
    `Sleep: ${formatMinutes(result.sleepMinutes)}`,
    `Elapsed: ${formatMinutes(result.elapsedMinutes)}`,
    `Viewing days: ${result.requiredViewingDays ?? '—'}`,
    `Completion: ${result.completionDate ?? '—'}`,
    `Progress: ${result.progressPercent}%`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

export function catalogSnapshot(): readonly StarWarsContent[] {
  return STAR_WARS_CATALOG;
}
