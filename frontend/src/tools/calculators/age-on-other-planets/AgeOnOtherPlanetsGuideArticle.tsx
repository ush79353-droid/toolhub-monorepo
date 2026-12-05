import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AOP_FAQS } from './content';
import { formatAgeYears, formatOrbitalPeriod, planetaryAgeYears } from './calculation';
import { PLANETS } from './types';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

const EXAMPLE_EARTH_AGE = 30;

const planetBlurbs: Record<
  string,
  { lead: string; meaning: string }
> = {
  mercury: {
    lead:
      'Mercury is the closest planet to the Sun and completes an orbit much faster than Earth—about 0.24 Earth years.',
    meaning:
      'You experience many Mercury years during one Earth year, so your Mercury age is much larger than your Earth age.',
  },
  venus: {
    lead:
      'Venus takes approximately 0.615 Earth years to complete one orbit—shorter than Earth’s year.',
    meaning:
      'Your Venus age is higher than your Earth age, but not nearly as high as on Mercury.',
  },
  earth: {
    lead:
      'Earth is the reference planet for this calculator. One Earth year is one completed orbit around the Sun.',
    meaning:
      'Your Earth age is the starting value; every other planetary age is scaled from it.',
  },
  mars: {
    lead:
      'Mars takes approximately 1.88 Earth years to complete one orbit.',
    meaning:
      'Because a Mars year is longer than an Earth year, you are younger in Mars years than in Earth years.',
  },
  jupiter: {
    lead:
      'Jupiter takes approximately 11.86 Earth years to orbit the Sun.',
    meaning:
      'Your numerical age in Jupiter years is much smaller—roughly one Jupiter year for every dozen Earth years.',
  },
  saturn: {
    lead:
      'Saturn takes approximately 29.45 Earth years to complete one orbit.',
    meaning:
      'A person who is about 30 Earth years old is roughly one Saturn year old.',
  },
  uranus: {
    lead:
      'Uranus takes approximately 84 Earth years to complete one orbit.',
    meaning:
      'Many people never complete even one Uranus year during their lifetime.',
  },
  neptune: {
    lead:
      'Neptune takes approximately 164.79 Earth years to orbit the Sun—longer than a typical human lifespan.',
    meaning:
      'Your Neptune age is a small fraction of one planetary year for almost everyone.',
  },
};

export function AgeOnOtherPlanetsGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Use the Age on Other Planets Calculator to convert the time you have
          lived on Earth into approximate ages on Mercury, Venus, Earth, Mars,
          Jupiter, Saturn, Uranus, and Neptune. Enter your Earth age or date of
          birth; the tool divides that Earth age by each planet’s orbital period
          in Earth years. Related:{' '}
          <Link href="/tools/age-calculator" className="text-primary hover:underline">
            Age Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/age-in-years-calculator"
            className="text-primary hover:underline"
          >
            Age in Years Calculator
          </Link>
          .
        </p>
      </section>

      <section id="how-age-works" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does age on other planets work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A person’s age is commonly measured by how many times Earth has
          completed an orbit around the Sun since their birth. Other planets
          take different amounts of time to orbit the Sun. A Mercury year is much
          shorter than an Earth year, while a Neptune year is considerably
          longer. The number of completed planetary years therefore differs
          depending on which planet you use as the clock. This calculator
          converts Earth age into approximate planetary years using those
          orbital periods—not each planet’s day length (rotation).
        </p>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate your age on other planets
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">
            Planetary Age = Earth Age ÷ Planetary Orbital Period (Earth years)
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: a person is {EXAMPLE_EARTH_AGE} Earth years old. Mars takes
          about 1.88 Earth years to complete one orbit, so{' '}
          {EXAMPLE_EARTH_AGE} ÷ 1.88 ≈{' '}
          {formatAgeYears(
            planetaryAgeYears(
              EXAMPLE_EARTH_AGE,
              PLANETS.find((p) => p.id === 'mars')!.orbitalPeriodEarthYears
            )
          )}{' '}
          Mars years. The calculator runs this division for all eight planets
          automatically.
        </p>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Earth age or date of birth.</li>
          <li>Enter your age in years, or pick birth and reference dates.</li>
          <li>Read the planetary ages and orbital-period comparison table.</li>
        </ol>
      </section>

      <section id="age-on-each-planet" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How old would you be on each planet?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Your numerical age shrinks as orbital periods grow. The table below
          uses an example Earth age of {EXAMPLE_EARTH_AGE} years—the same
          default as the calculator. Change the inputs on the right to update
          live results; this article table is an illustration of the formula.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">Planet</th>
                <th className="py-2 pr-3 font-semibold text-accent">
                  Age ({EXAMPLE_EARTH_AGE} Earth years)
                </th>
                <th className="py-2 font-semibold text-accent">
                  Orbital period
                </th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {PLANETS.map((p) => (
                <tr key={p.id} className="border-b border-border">
                  <td className="py-2 pr-3 font-medium text-accent">{p.name}</td>
                  <td className="py-2 pr-3 tabular-nums">
                    {formatAgeYears(
                      planetaryAgeYears(EXAMPLE_EARTH_AGE, p.orbitalPeriodEarthYears)
                    )}{' '}
                    years
                  </td>
                  <td className="py-2 tabular-nums">
                    {formatOrbitalPeriod(p.orbitalPeriodEarthYears)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Live ages always come from your current calculator inputs—never from
          hardcoded result cards in the UI.
        </div>
      </section>

      <section id="planetary-years" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Planetary years and orbital periods
        </h2>
        <p className="mt-3 text-muted-foreground">
          A planetary year is the time required for a planet to complete one
          orbit around the Sun. Periods below are measured relative to Earth
          years. Do not confuse them with rotation periods (the length of a
          day on that world).
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">Planet</th>
                <th className="py-2 font-semibold text-accent">
                  Orbital period (Earth years)
                </th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {PLANETS.map((p) => (
                <tr key={p.id} className="border-b border-border">
                  <td className="py-2 pr-3">{p.name}</td>
                  <td className="py-2 tabular-nums">
                    {p.orbitalPeriodEarthYears.toLocaleString('en-US', {
                      maximumFractionDigits: 7,
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="planet-explanations" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Individual planet explanations
        </h2>
        <div className="mt-4 space-y-5">
          {PLANETS.map((p) => {
            const blurb = planetBlurbs[p.id]!;
            const age30 = planetaryAgeYears(
              EXAMPLE_EARTH_AGE,
              p.orbitalPeriodEarthYears
            );
            return (
              <div key={p.id} id={`planet-${p.id}`} className="scroll-mt-28">
                <h3 className="text-lg font-semibold text-accent">{p.name}</h3>
                <p className="mt-2 text-muted-foreground">{blurb.lead}</p>
                <p className="mt-2 text-muted-foreground">{blurb.meaning}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Orbital period: {formatOrbitalPeriod(p.orbitalPeriodEarthYears)}.
                  At {EXAMPLE_EARTH_AGE} Earth years → about{' '}
                  {formatAgeYears(age30)} {p.name} years.
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="age-comparison" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Age comparison across planets
        </h2>
        <p className="mt-3 text-muted-foreground">
          Sorted from shortest to longest year, ages fall from Mercury through
          Neptune. Use the calculator’s live table for your own Earth age; the
          comparison below restates the {EXAMPLE_EARTH_AGE}-year example.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">Planet</th>
                <th className="py-2 pr-3 font-semibold text-accent">Your age</th>
                <th className="py-2 font-semibold text-accent">
                  One planetary year
                </th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {PLANETS.map((p) => (
                <tr key={p.id} className="border-b border-border">
                  <td className="py-2 pr-3">{p.name}</td>
                  <td className="py-2 pr-3 tabular-nums">
                    {formatAgeYears(
                      planetaryAgeYears(EXAMPLE_EARTH_AGE, p.orbitalPeriodEarthYears)
                    )}
                  </td>
                  <td className="py-2 tabular-nums">
                    {formatOrbitalPeriod(p.orbitalPeriodEarthYears)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="age-planets-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...AOP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
