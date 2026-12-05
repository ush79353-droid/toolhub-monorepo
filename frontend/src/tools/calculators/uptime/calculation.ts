import {
  DISCLAIMER,
  MODEL_NOTE,
  SECONDS_PER_DAY,
  SECONDS_PER_MONTH,
  SECONDS_PER_WEEK,
  SECONDS_PER_YEAR,
  type DisplayMode,
  type PeriodBreakdown,
  type UptimeResult,
} from './types';

export {
  SECONDS_PER_DAY,
  SECONDS_PER_MONTH,
  SECONDS_PER_WEEK,
  SECONDS_PER_YEAR,
};

/** Trim IEEE noise for SLA-style percentages / second counts. */
function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function calculateDowntimePercentage(uptimePercent: number): number {
  return clean(100 - uptimePercent);
}

export function calculateUptimeDuration(
  totalSeconds: number,
  uptimePercent: number
): number {
  return clean(totalSeconds * (uptimePercent / 100));
}

export function calculateDowntimeDuration(
  totalSeconds: number,
  uptimePercent: number
): number {
  // Prefer downtime% path so 99.9 → exactly 0.1 → exact worksheet seconds.
  const downPct = calculateDowntimePercentage(uptimePercent);
  return clean(totalSeconds * (downPct / 100));
}

export function calculateDailyAvailability(uptimePercent: number) {
  return {
    total: SECONDS_PER_DAY,
    uptime: calculateUptimeDuration(SECONDS_PER_DAY, uptimePercent),
    downtime: calculateDowntimeDuration(SECONDS_PER_DAY, uptimePercent),
  };
}

export function calculateWeeklyAvailability(uptimePercent: number) {
  return {
    total: SECONDS_PER_WEEK,
    uptime: calculateUptimeDuration(SECONDS_PER_WEEK, uptimePercent),
    downtime: calculateDowntimeDuration(SECONDS_PER_WEEK, uptimePercent),
  };
}

export function calculateMonthlyAvailability(uptimePercent: number) {
  return {
    total: SECONDS_PER_MONTH,
    uptime: calculateUptimeDuration(SECONDS_PER_MONTH, uptimePercent),
    downtime: calculateDowntimeDuration(SECONDS_PER_MONTH, uptimePercent),
  };
}

export function calculateYearlyAvailability(uptimePercent: number) {
  return {
    total: SECONDS_PER_YEAR,
    uptime: calculateUptimeDuration(SECONDS_PER_YEAR, uptimePercent),
    downtime: calculateDowntimeDuration(SECONDS_PER_YEAR, uptimePercent),
  };
}

/** Split absolute seconds into days / hours / minutes / fractional seconds. */
export function splitDuration(totalSeconds: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  if (!(totalSeconds > 0) || !Number.isFinite(totalSeconds)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const days = Math.floor(totalSeconds / SECONDS_PER_DAY);
  let rem = totalSeconds - days * SECONDS_PER_DAY;
  const hours = Math.floor(rem / 3600);
  rem -= hours * 3600;
  const minutes = Math.floor(rem / 60);
  const seconds = rem - minutes * 60;
  return { days, hours, minutes, seconds };
}

function formatQty(n: number, digits = 1): string {
  if (!Number.isFinite(n)) return '0';
  if (Number.isInteger(n)) return String(n);
  const rounded = Number(n.toFixed(digits));
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded);
}

/** Human-readable duration (prefers largest useful units). */
export function formatDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '0 seconds';
  if (totalSeconds === 0) return '0 seconds';
  if (totalSeconds < 60) {
    return `${formatQty(totalSeconds, totalSeconds < 10 ? 2 : 1)} seconds`;
  }
  const { days, hours, minutes, seconds } = splitDuration(totalSeconds);
  const parts: string[] = [];
  if (days) parts.push(days === 1 ? '1 day' : `${days} days`);
  if (hours) parts.push(hours === 1 ? '1 hour' : `${hours} hours`);
  if (minutes) parts.push(minutes === 1 ? '1 minute' : `${minutes} minutes`);
  if (seconds > 0 || parts.length === 0) {
    const s = formatQty(seconds, seconds < 10 ? 2 : 1);
    parts.push(`${s} seconds`);
  }
  return parts.join(', ');
}

function buildPeriod(
  totalSeconds: number,
  uptimeSeconds: number,
  downtimeSeconds: number,
  displayMode: DisplayMode,
  style: 'daily' | 'long'
): PeriodBreakdown {
  const active =
    displayMode === 'uptime' ? uptimeSeconds : downtimeSeconds;
  const parts = splitDuration(active);

  if (style === 'daily') {
    // Daily card: hours, minutes, seconds (no days field)
    const hours = Math.floor(active / 3600);
    const rem = active - hours * 3600;
    const minutes = Math.floor(rem / 60);
    const seconds = rem - minutes * 60;
    return {
      totalSeconds,
      uptimeSeconds,
      downtimeSeconds,
      days: 0,
      hours,
      minutes,
      seconds,
      displayPrimary: String(hours),
      displaySecondary: `${minutes}`,
      displayCombined: formatDuration(active),
    };
  }

  // Weekly / monthly / yearly: days + hours fields
  return {
    totalSeconds,
    uptimeSeconds,
    downtimeSeconds,
    days: parts.days,
    hours: parts.hours,
    minutes: parts.minutes,
    seconds: parts.seconds,
    displayPrimary: String(parts.days),
    displaySecondary: String(parts.hours),
    displayCombined: formatDuration(active),
  };
}

export function generateUptimeResult(opts: {
  uptimePercent: number;
  displayMode: DisplayMode;
}): UptimeResult {
  const { uptimePercent, displayMode } = opts;
  const downtimePercent = calculateDowntimePercentage(uptimePercent);

  const dailyRaw = calculateDailyAvailability(uptimePercent);
  const weeklyRaw = calculateWeeklyAvailability(uptimePercent);
  const monthlyRaw = calculateMonthlyAvailability(uptimePercent);
  const yearlyRaw = calculateYearlyAvailability(uptimePercent);

  const daily = buildPeriod(
    dailyRaw.total,
    dailyRaw.uptime,
    dailyRaw.downtime,
    displayMode,
    'daily'
  );
  // Fix daily displaySecondary to show minutes clearly + seconds via combined
  daily.displayPrimary = String(daily.hours);
  daily.displaySecondary = String(daily.minutes);

  const weekly = buildPeriod(
    weeklyRaw.total,
    weeklyRaw.uptime,
    weeklyRaw.downtime,
    displayMode,
    'long'
  );
  const monthly = buildPeriod(
    monthlyRaw.total,
    monthlyRaw.uptime,
    monthlyRaw.downtime,
    displayMode,
    'long'
  );
  const yearly = buildPeriod(
    yearlyRaw.total,
    yearlyRaw.uptime,
    yearlyRaw.downtime,
    displayMode,
    'long'
  );

  const modeLabel = displayMode === 'uptime' ? 'Uptime' : 'Downtime';
  const summaryText = [
    `Uptime ${uptimePercent}% · Downtime ${Number(downtimePercent.toPrecision(12))}%`,
    `Display: ${modeLabel}`,
    `Daily ${modeLabel.toLowerCase()}: ${daily.displayCombined}`,
    `Weekly ${modeLabel.toLowerCase()}: ${weekly.displayCombined}`,
    `Monthly ${modeLabel.toLowerCase()}: ${monthly.displayCombined}`,
    `Yearly ${modeLabel.toLowerCase()}: ${yearly.displayCombined}`,
  ].join('\n');

  return {
    uptimePercent,
    downtimePercent,
    displayMode,
    daily,
    weekly,
    monthly,
    yearly,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: UptimeResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

/** Comparison table rows for common SLAs (downtime seconds). */
export function buildSlaComparisonTable(): readonly {
  uptimePercent: number;
  dailyDowntime: number;
  weeklyDowntime: number;
  monthlyDowntime: number;
  yearlyDowntime: number;
}[] {
  return [99, 99.9, 99.99, 99.999].map((uptimePercent) => ({
    uptimePercent,
    dailyDowntime: calculateDowntimeDuration(SECONDS_PER_DAY, uptimePercent),
    weeklyDowntime: calculateDowntimeDuration(SECONDS_PER_WEEK, uptimePercent),
    monthlyDowntime: calculateDowntimeDuration(
      SECONDS_PER_MONTH,
      uptimePercent
    ),
    yearlyDowntime: calculateDowntimeDuration(SECONDS_PER_YEAR, uptimePercent),
  }));
}
