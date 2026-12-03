import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MP_FAQS } from './content';

/** Verified against `calculateMoonPhase('2024-10-17')` (mean Meeus model). */
const SAMPLE = {
  date: '2024-10-17',
  phaseName: 'Full Moon',
  ageInDays: '14.04',
  phaseAngle: '171.2',
  illumination: '99.4%',
  nextNewMoonIso: '2024-11-01',
  nextFullMoonIso: '2024-10-17',
} as const;

export function MoonPhaseGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Moon Phase Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use this calculator to find the Moon&apos;s phase on any date: the
          eight principal phase names, illuminated fraction, lunar age in the
          current synodic cycle, and upcoming New or Full Moons. Results use a
          documented mean-lunation model suitable for education.
        </p>
      </section>

      <section id="why-phases" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why do we have Moon phases?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The Moon orbits Earth roughly once a month. Sunlight always illuminates
          about half of the lunar sphere. From Earth we see changing portions of
          that lit half as the Sun–Earth–Moon geometry shifts, so the Moon
          appears to grow from a thin crescent to a full disk and back again.
          The cycle repeats with each synodic month—the average New-Moon-to-New-Moon
          interval of about 29.53 days.
        </p>
        <p className="mt-3 text-muted-foreground">
          Phases are not Earth&apos;s shadow on the Moon (that is a lunar
          eclipse). Everyday “shapes” are simply viewing angles of the sunlit
          hemisphere.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our Moon phase calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Open the calculator (defaults to today&apos;s date).</li>
          <li>Select any historical or future date within the supported range.</li>
          <li>
            Optionally enable <strong className="text-accent">Display more information</strong>{' '}
            for age angle details and previous/next New and Full Moons.
          </li>
          <li>
            Choose <strong className="text-accent">New Moon</strong> or{' '}
            <strong className="text-accent">Full Moon</strong> only when you want
            the highlighted upcoming event—this does not override the phase on
            the selected date.
          </li>
          <li>Read the phase name, illustration, illumination, and age.</li>
        </ol>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the Moon phase?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Astronomically, phase follows the elongation of the Moon from the Sun.
          This tool approximates mean New Moons with a Jean Meeus–style formula,
          then sets lunar age as days since the previous mean New Moon. Phase
          angle ≈ 360° × age / 29.530588853. Illumination uses the spherical
          approximation (1 − cos θ) / 2. Eight names are assigned in 45° bins
          around the cycle. Waxing covers angles between New and Full; waning
          covers Full back to New.
        </p>
        <p className="mt-3 text-muted-foreground">
          Related date tools:{' '}
          <Link
            href="/tools/date-calculator"
            className="text-primary hover:underline"
          >
            Date Calculator
          </Link>
          ,{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          ,{' '}
          <Link
            href="/tools/leap-year-calculator"
            className="text-primary hover:underline"
          >
            Leap Year Calculator
          </Link>
          .
        </p>
      </section>

      <section id="sample" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Sample Moon phase calculation
        </h2>
        <p className="mt-3 text-muted-foreground">
          Engine output for <strong className="text-accent">{SAMPLE.date}</strong>{' '}
          (UTC calendar day, mean Meeus model):
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            Phase:{' '}
            <strong className="text-accent">{SAMPLE.phaseName}</strong>
          </li>
          <li>Moon age: {SAMPLE.ageInDays} days</li>
          <li>Phase angle: {SAMPLE.phaseAngle}°</li>
          <li>Illumination: {SAMPLE.illumination}</li>
          <li>Next New Moon: {SAMPLE.nextNewMoonIso}</li>
          <li>Next Full Moon: {SAMPLE.nextFullMoonIso}</li>
        </ul>
      </section>

      <section id="eight-phases" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Understanding the eight Moon phases
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm text-muted-foreground">
            <thead>
              <tr className="border-b border-border text-accent">
                <th className="py-2 pr-3 font-semibold">Moon phase</th>
                <th className="py-2 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">New Moon</td>
                <td className="py-2">
                  Moon is approximately between Earth and Sun
                </td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Waxing Crescent</td>
                <td className="py-2">Illuminated portion is increasing</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">First Quarter</td>
                <td className="py-2">Approximately half illuminated</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Waxing Gibbous</td>
                <td className="py-2">
                  More than half illuminated and increasing
                </td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Full Moon</td>
                <td className="py-2">Moon appears fully illuminated</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Waning Gibbous</td>
                <td className="py-2">Illuminated portion is decreasing</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">Last Quarter</td>
                <td className="py-2">Approximately half illuminated</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Waning Crescent</td>
                <td className="py-2">
                  Less than half illuminated and decreasing
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="moon-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently Asked Questions
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
