import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { exampleConversion } from './calculation';
import { HAAB_MONTH_NAMES, TZOLKIN_DAY_NAMES } from './types';
import { MAYAN_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const ex2012 = exampleConversion('2012-12-21');
const ex2000 = exampleConversion('2000-01-01');
const ex2026 = exampleConversion('2026-12-05');

export function MayanCalendarGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Mayan Calendar Converter turns a Gregorian calendar date into the
          interlocking Maya systems: Long Count, Tzolk&apos;in, Haab&apos;, and
          Calendar Round. It is built for learning calendrical mathematics and
          history—not for predicting disasters.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/date-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Date Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/day-of-the-week-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Day of the Week Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/easter-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Easter Calculator
          </Link>
          .
        </div>
      </section>

      <section id="mayan-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the Mayan calendar?
        </h2>
        <p className="mt-3 text-muted-foreground">
          “The Mayan calendar” is really a family of counts used across Classic
          and Postclassic Maya societies for ceremony, agriculture, astronomy,
          and historical inscription. Unlike a single civil year, Maya
          timekeeping layered a sacred 260-day count, a 365-day vague solar
          year, and a continuous Long Count that stamps unique day numbers onto
          monuments and codices.
        </p>
      </section>

      <section id="mayan-history" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          History of the Mayan calendar
        </h2>
        <p className="mt-3 text-muted-foreground">
          Maya scholars refined earlier Mesoamerican day-keeping. Stelae,
          lintels, and painted books record Long Count dates, Venus tables, and
          ritual almanacs. Colonial-period documents later helped scholars
          propose Gregorian correlations. Modern converters inherit that
          scholarly bridge—especially the Goodman–Martínez–Thompson (GMT)
          constant—rather than a single “official” Maya-to-Gregorian decree.
        </p>
      </section>

      <section id="mayan-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does the Mayan calendar work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Four representations appear together on many inscriptions:
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[28rem]">
            <thead>
              <tr>
                <th className={th}>Calendar</th>
                <th className={th}>Cycle</th>
                <th className={th}>Main purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Long Count</td>
                <td className={td}>Extended day count</td>
                <td className={td}>Absolute chronology</td>
              </tr>
              <tr>
                <td className={td}>Tzolk&apos;in</td>
                <td className={td}>260 days</td>
                <td className={td}>Sacred / ceremonial</td>
              </tr>
              <tr>
                <td className={td}>Haab&apos;</td>
                <td className={td}>365 days</td>
                <td className={td}>Solar / agricultural year</td>
              </tr>
              <tr>
                <td className={td}>Calendar Round</td>
                <td className={td}>18,980 days</td>
                <td className={td}>Combined sacred + solar date</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="mayan-long-count" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The Mayan Long Count calendar
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Long Count writes a day total in five places:
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[20rem]">
            <thead>
              <tr>
                <th className={th}>Unit</th>
                <th className={th}>Days</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Kin</td>
                <td className={td}>1</td>
              </tr>
              <tr>
                <td className={td}>Uinal</td>
                <td className={td}>20</td>
              </tr>
              <tr>
                <td className={td}>Tun</td>
                <td className={td}>360</td>
              </tr>
              <tr>
                <td className={td}>Katun</td>
                <td className={td}>7,200</td>
              </tr>
              <tr>
                <td className={td}>Baktun</td>
                <td className={td}>144,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={formulaBox}>
          <p>
            <strong>Long Count total:</strong> D = 144000B + 7200K + 360T + 20U +
            N
          </p>
          <p className="text-xs">
            B = Baktun, K = Katun, T = Tun, U = Uinal, N = Kin. Note the Tun is
            18×20 = 360 days—not a 365-day Haab&apos; year.
          </p>
        </div>
      </section>

      <section id="mayan-tzolkin" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The Tzolk&apos;in calendar
        </h2>
        <p className="mt-3 text-muted-foreground">
          Numbers 1–13 combine with 20 day names. Both advance each day, so the
          pair repeats every 260 days.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[22rem]">
            <thead>
              <tr>
                <th className={th}>#</th>
                <th className={th}>Day name</th>
              </tr>
            </thead>
            <tbody>
              {TZOLKIN_DAY_NAMES.map((name, i) => (
                <tr key={name}>
                  <td className={td}>{i + 1}</td>
                  <td className={td}>{name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mayan-haab" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The Haab&apos; calendar
        </h2>
        <p className="mt-3 text-muted-foreground">
          Eighteen months of 20 days plus a five-day Wayeb&apos; period make 365
          days. Traditional Haab&apos; does not add Gregorian leap days.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[22rem]">
            <thead>
              <tr>
                <th className={th}>#</th>
                <th className={th}>Month</th>
                <th className={th}>Length</th>
              </tr>
            </thead>
            <tbody>
              {HAAB_MONTH_NAMES.map((name, i) => (
                <tr key={name}>
                  <td className={td}>{i + 1}</td>
                  <td className={td}>{name}</td>
                  <td className={td}>{i === 18 ? 5 : 20}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mayan-round" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The Calendar Round
        </h2>
        <p className="mt-3 text-muted-foreground">
          Pairing Tzolk&apos;in with Haab&apos; yields a combined label such as{' '}
          {ex2012.calendarRound}. The same pair returns after:
        </p>
        <div className={formulaBox}>
          <p>
            <strong>LCM(260, 365) = 18,980 days</strong> ≈ 52 Haab&apos; years
          </p>
        </div>
      </section>

      <section id="mayan-convert" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to convert Gregorian dates to Mayan dates
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select a Gregorian date.</li>
          <li>Convert it to a Julian Day Number (JDN).</li>
          <li>Subtract the correlation constant (default GMT 584283).</li>
          <li>Decompose the day total into Long Count places.</li>
          <li>Map the same total into Tzolk&apos;in and Haab&apos;.</li>
          <li>Combine those for the Calendar Round.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Worked example from this converter&apos;s engine (GMT):
        </p>
        <div className={formulaBox}>
          <p>
            <strong>{ex2012.gregorianLabel}</strong> → JDN{' '}
            {ex2012.julianDayNumber.toLocaleString('en-US')} → Long Count days{' '}
            {ex2012.longCountDays.toLocaleString('en-US')}
          </p>
          <p>
            Long Count <strong>{ex2012.longCount.notation}</strong> · Tzolk&apos;in{' '}
            <strong>{ex2012.tzolkin.label}</strong> · Haab&apos;{' '}
            <strong>{ex2012.haab.label}</strong>
          </p>
        </div>
        <div className={tableWrap}>
          <table className="w-full min-w-[32rem]">
            <thead>
              <tr>
                <th className={th}>Gregorian</th>
                <th className={th}>JDN</th>
                <th className={th}>Long Count</th>
                <th className={th}>Calendar Round</th>
              </tr>
            </thead>
            <tbody>
              {[ex2012, ex2000, ex2026].map((r) => (
                <tr key={r.gregorianIso}>
                  <td className={td}>{r.gregorianLabel}</td>
                  <td className={td}>{r.julianDayNumber}</td>
                  <td className={td}>{r.longCount.notation}</td>
                  <td className={td}>{r.calendarRound}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mayan-math" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Mayan calendar mathematics
        </h2>
        <p className="mt-3 text-muted-foreground">
          Conversion hinges on integer day arithmetic. After JDN − correlation,
          modular offsets recover the sacred and solar labels anchored at epoch
          0.0.0.0.0 = 4 Ajaw 8 Kumk&apos;u under GMT. Changing the constant
          slides every result without rewriting Maya-internal structure.
        </p>
        <div className={formulaBox}>
          <p>Long Count days = JDN − C</p>
          <p className="text-xs">
            C = 584283 (GMT) by default; optional 584285 shifts results by two
            days.
          </p>
        </div>
      </section>

      <section id="mayan-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MAYAN_FAQS]} />
        </div>
      </section>
    </article>
  );
}
