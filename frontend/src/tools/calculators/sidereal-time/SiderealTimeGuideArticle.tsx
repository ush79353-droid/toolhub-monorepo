import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ST_FAQS } from './content';

export function SiderealTimeGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Sidereal Time Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Sidereal time measures Earth&apos;s rotation relative to the distant
          stars (the equinox), not the Sun. This calculator computes Greenwich
          Mean Sidereal Time (GMST), Local Mean Sidereal Time (LMST), and an
          educational Greenwich Apparent Sidereal Time (GAST) from date, clock
          time, UTC offset, and longitude.
        </p>
      </section>

      <section id="what-is" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is sidereal time?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A mean sidereal day—the time for Earth to rotate once relative to the
          stars—is about{' '}
          <strong className="text-accent">23h 56m 4.09s</strong>. Civil clocks
          follow the mean solar day (24h). Greenwich sidereal time is defined at
          longitude 0°; local sidereal time shifts with the observer&apos;s
          longitude.
        </p>
      </section>

      <section id="why-important" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why is sidereal time important?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Astronomers use sidereal time with right ascension to find an
          object&apos;s hour angle and whether it is well placed for observing.
          Telescope mounts, observatory schedules, and celestial coordinate
          conversions all lean on Earth&apos;s stellar rotation angle.
        </p>
      </section>

      <section id="how-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate sidereal time?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Take the date and local clock time.</li>
          <li>Apply the UTC offset to obtain UTC (≈ UT1 here).</li>
          <li>Form the Julian Date JD.</li>
          <li>
            Compute T = (JD − 2451545.0) / 36525.
          </li>
          <li>
            Evaluate GMST from the IAU polynomial, normalize 0°–360°, divide by
            15 for hours.
          </li>
          <li>For LMST, add λ/15 (east positive) and normalize 0–24 h.</li>
          <li>Format as HH:MM:SS.s.</li>
        </ol>
        <p className="mt-3 font-mono text-xs text-muted-foreground">
          GMST° = 280.46061837 + 360.98564736629(JD−2451545) + 0.000387933 T² −
          T³/38710000
        </p>
      </section>

      <section id="mean-apparent" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate sidereal time: mean and apparent
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Mean</strong> sidereal time follows the
          mean equinox (GMST).{' '}
          <strong className="text-accent">Apparent</strong> sidereal time (GAST)
          adds the equation of the equinoxes from nutation: roughly Δψ cos ε.
          Precession is already embedded in the GMST model; nutation provides the
          small apparent correction. This tool uses a short Meeus-style nutation
          series—transparent about being educational, not IAU 2000B.
        </p>
      </section>

      <section id="local-sidereal" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Where are your minutes? How to calculate local sidereal time?
        </h2>
        <p className="mt-3 font-mono text-sm text-accent">
          LMST = GMST + λ/15
        </p>
        <p className="mt-3 text-muted-foreground">
          Example: at JD 2451545.0, GMST ≈{' '}
          <strong className="text-accent">18.697374558 h</strong>. For λ = +75°
          (east), λ/15 = 5 h, so LMST ≈{' '}
          <strong className="text-accent">23.697374558 h</strong> → about
          23:41:50.5. West longitudes subtract hours.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our sidereal time calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose LMST, GMST, or GAST mode.</li>
          <li>Enter the date and clock time.</li>
          <li>Set the UTC offset in hours.</li>
          <li>Enter longitude (and optional latitude / RA).</li>
          <li>Read the primary sidereal time and detail lines (JD, GMST, GAST, LMST).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Related:{' '}
          <Link
            href="/tools/moon-phase-calculator"
            className="text-primary hover:underline"
          >
            Moon Phase Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/reverse-time-calculator"
            className="text-primary hover:underline"
          >
            Reverse Time Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          .
        </p>
      </section>

      <section id="sidereal-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ST_FAQS]} />
        </div>
      </section>
    </article>
  );
}
