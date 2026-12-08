/**
 * IANA zone catalog via Intl.supportedValuesOf('timeZone').
 */

export interface ZoneOption {
  iana: string;
  label: string;
  city: string;
  searchText: string;
}

let cached: readonly ZoneOption[] | null = null;

export function getSupportedTimeZones(): readonly ZoneOption[] {
  if (cached) return cached;
  let ids: string[] = [];
  try {
    if (typeof Intl !== 'undefined' && 'supportedValuesOf' in Intl) {
      ids = (Intl as typeof Intl & { supportedValuesOf(k: string): string[] }).supportedValuesOf(
        'timeZone',
      );
    }
  } catch {
    ids = [];
  }
  if (ids.length === 0) {
    ids = [
      'Etc/GMT+12',
      'Pacific/Honolulu',
      'America/Anchorage',
      'America/Los_Angeles',
      'America/Denver',
      'America/Chicago',
      'America/New_York',
      'America/Toronto',
      'America/Sao_Paulo',
      'Europe/London',
      'Europe/Paris',
      'Europe/Berlin',
      'Africa/Cairo',
      'Asia/Dubai',
      'Asia/Karachi',
      'Asia/Kolkata',
      'Asia/Kathmandu',
      'Asia/Dhaka',
      'Asia/Bangkok',
      'Asia/Singapore',
      'Asia/Tokyo',
      'Australia/Sydney',
      'Pacific/Auckland',
      'UTC',
    ];
  }

  const options = ids.map((iana) => {
    const city = iana.includes('/') ? iana.split('/').pop()!.replace(/_/g, ' ') : iana;
    const label = `${city} (${iana})`;
    return {
      iana,
      label,
      city,
      searchText: `${iana} ${city} ${label}`.toLowerCase(),
    };
  });
  options.sort((a, b) => a.iana.localeCompare(b.iana));
  cached = options;
  return cached;
}

export function getTimeZoneLabel(iana: string): string {
  const hit = getSupportedTimeZones().find((z) => z.iana === iana);
  return hit?.label ?? iana;
}

export function filterTimeZones(
  query: string,
  instant: Date | null,
): readonly ZoneOption[] {
  const all = getSupportedTimeZones();
  const q = query.trim().toLowerCase();
  if (!q) return all;

  const offsetNeedle = q.replace(/\s+/g, '');
  const wantsOffset =
    offsetNeedle.startsWith('utc') ||
    offsetNeedle.startsWith('+') ||
    offsetNeedle.startsWith('-') ||
    offsetNeedle.startsWith('−');

  return all.filter((z) => {
    if (z.searchText.includes(q)) return true;
    if (!wantsOffset || !instant) return false;
    try {
      const label = formatOffsetAt(instant, z.iana).toLowerCase().replace('−', '-');
      const needle = offsetNeedle.replace('−', '-');
      return label.includes(needle) || label.replace(':', '').includes(needle.replace(':', ''));
    } catch {
      return false;
    }
  });
}

function formatOffsetAt(instant: Date, timeZone: string): string {
  const wall = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'longOffset',
    hour: '2-digit',
  }).formatToParts(instant);
  const name = wall.find((p) => p.type === 'timeZoneName')?.value ?? '';
  // Fallback short GMT
  if (name) return name.replace('GMT', 'UTC');
  return timeZone;
}

export function isIanaSupported(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone }).format(new Date(0));
    return true;
  } catch {
    return false;
  }
}
