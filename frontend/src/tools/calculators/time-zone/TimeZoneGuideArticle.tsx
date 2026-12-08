import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TZ_FAQS } from './content';
import { DaylightSavingMap, USTimeZoneMap, WorldTimeZoneMap } from './maps';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';

export function TimeZoneGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="tz-what" className={h2}>
        What is Time Zone?
      </h2>
      <p className={p}>
        A time zone is a region that keeps the same civil clock. Zones roughly
        follow longitude—about 15° of longitude per hour from Greenwich—but
        political borders, islands, and trade links often bend the lines.
      </p>
      <p className={p}>
        Coordinated Universal Time (UTC) is the modern reference. Greenwich Mean
        Time (GMT) historically meant mean solar time at Greenwich; everyday
        schedules often treat UTC and GMT alike, while this calculator uses IANA
        identifiers and UTC offsets for the selected date.
      </p>
      <p className={p}>
        Offsets are not always whole hours. Examples include India (UTC+05:30)
        and Nepal (UTC+05:45). Standard time names (EST, CET, JST) are regional
        labels on top of those offsets.
      </p>

      <h2 id="tz-map" className={h2}>
        The Time Zone Map
      </h2>
      <p className={p}>
        In theory, Earth divides into 24 one-hour strips. In practice, countries
        choose offsets for convenience—China uses one nationwide zone; Spain and
        France sit west of their solar noon relative to UTC+1. The International
        Date Line near the ±12 band shifts the calendar day when you cross it.
      </p>
      <WorldTimeZoneMap />

      <h2 id="tz-us-map" className={h2}>
        U.S. Time Zone Map
      </h2>
      <p className={p}>
        The contiguous United States uses four main zones, plus Alaska and
        Hawaii-Aleutian time. Standard and daylight offsets:
      </p>
      <ul className={ul}>
        <li>
          <strong className="text-accent">Eastern:</strong> UTC−05:00 / UTC−04:00
          DST
        </li>
        <li>
          <strong className="text-accent">Central:</strong> UTC−06:00 / UTC−05:00
          DST
        </li>
        <li>
          <strong className="text-accent">Mountain:</strong> UTC−07:00 / UTC−06:00
          DST
        </li>
        <li>
          <strong className="text-accent">Pacific:</strong> UTC−08:00 / UTC−07:00
          DST
        </li>
        <li>
          <strong className="text-accent">Alaska:</strong> UTC−09:00 / UTC−08:00
          DST
        </li>
        <li>
          <strong className="text-accent">Hawaii-Aleutian:</strong> UTC−10:00
          (Hawaii does not observe DST)
        </li>
      </ul>
      <p className={p}>
        Most of Arizona stays on Mountain Standard Time year-round; the Navajo
        Nation observes DST. Always check the specific IANA zone for exceptions.
      </p>
      <USTimeZoneMap />

      <h2 id="tz-dst" className={h2}>
        Daylight Saving Time
      </h2>
      <p className={p}>
        Many regions spring clocks forward in warm months and fall back later.
        Spring-forward creates a gap (nonexistent local times); fall-back creates
        a fold (ambiguous local times). Start and end dates differ by country and
        can change by law.
      </p>
      <p className={p}>
        International differences therefore depend on the date: New York and
        London may be five hours apart in winter and four in summer—or briefly
        mismatched when only one side has switched.
      </p>
      <DaylightSavingMap />
      <p className={callout}>
        Time-zone conversions automatically use the applicable daylight-saving
        rules for the selected date and location. Historical and regional
        exceptions may apply.
      </p>

      <h2 id="tz-related" className={h2}>
        Related calculators
      </h2>
      <div className="mt-3 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm">
        Related:{' '}
        <Link
          href="/tools/time-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Time Calculator
        </Link>
        {' · '}
        <Link
          href="/tools/date-calculator"
          className="font-medium text-sky-700 underline-offset-2 hover:underline"
        >
          Date Calculator
        </Link>
      </div>

      <h2 id="tz-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...TZ_FAQS]} />
      </div>
    </article>
  );
}
