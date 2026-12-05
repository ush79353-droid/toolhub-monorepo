import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  buildParamsFromUi,
  calculateNewInfections,
  formatPopulation,
  simulateZombieOutbreak,
} from './calculation';
import { ZOMBIE_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const demoParams = buildParamsFromUi({
  humans: 10_000,
  zombies: 10,
  infected: 5,
  transmissionPct: 40,
  contactRate: 1.5,
  incubationDays: 2,
  conversionPct: 50,
  immunityPct: 5,
  zombieRemovalPct: 1,
  activityPct: 100,
  efficiencyPct: 100,
  defensePct: 0,
  recoveryPct: 0,
  days: 30,
});
const demo = simulateZombieOutbreak(demoParams);
const demoLast = demo.points[demo.points.length - 1]!;
const demoInfect = calculateNewInfections({
  S: demoParams.S0,
  E: demoParams.E0,
  I: demoParams.I0,
  Z: demoParams.Z0,
  transmissionProb: demoParams.transmissionProb,
  contactRate: demoParams.contactRate,
  defenseFactor: demoParams.defenseFactor,
});

export function ZombieInvasionGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Zombie Invasion Calculator lets you experiment with fictional
          outbreak scenarios: set populations, transmission, incubation, and
          resistance, then watch how humans and zombies change day by day. It
          is a deterministic mathematical toy—not a real epidemiological
          forecast.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/vampire-apocalypse-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Vampire Apocalypse Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/snowman-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Snowman Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/christmas-countdown-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Christmas Countdown Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/new-years-resolutions-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            New Year&apos;s Resolutions Calculator
          </Link>
          .
        </div>
      </section>

      <section id="zi-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What are zombies?</h2>
        <p className="mt-3 text-muted-foreground">
          In fiction, zombies are reanimated or infected beings that threaten
          the living. Folklore, literature, and film shaped tropes of
          slow-walking dead, rage viruses, and civilization collapse. Unlike
          real organisms, movie zombies follow story rules—not verified
          biology. This calculator treats them as a labeled compartment in a
          population model.
        </p>
        <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-slate-900 p-4">
          <svg
            viewBox="0 0 200 140"
            className="mx-auto h-auto w-40"
            role="img"
            aria-label="Stylized cartoon zombie silhouette for illustration"
          >
            <circle cx="100" cy="48" r="28" fill="#86efac" />
            <rect x="78" y="72" width="44" height="48" rx="8" fill="#4ade80" />
            <circle cx="90" cy="44" r="4" fill="#14532d" />
            <circle cx="112" cy="44" r="4" fill="#14532d" />
            <path
              d="M88 58 Q100 66 112 58"
              stroke="#14532d"
              strokeWidth="2"
              fill="none"
            />
            <text
              x="100"
              y="132"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="10"
            >
              Fiction only
            </text>
          </svg>
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            Decorative illustration—not a scientific diagram.
          </figcaption>
        </figure>
      </section>

      <section id="zi-simulating" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Simulating a zombie apocalypse
        </h2>
        <p className="mt-3 text-muted-foreground">
          A hypothetical outbreak can be represented with initial populations,
          contact and transmission assumptions, incubation before conversion,
          and optional resistance. Small starting zombie counts can explode or
          fizzle depending on those knobs—the same idea that makes epidemic
          toys interesting, without claiming real-world validity.
        </p>
      </section>

      <section id="zi-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does the calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select a scenario (or Custom).</li>
          <li>Enter initial humans, zombies, and infected.</li>
          <li>Set transmission, contacts, incubation, and conversion.</li>
          <li>Tune immunity, defense, activity, and removal if desired.</li>
          <li>Choose duration (7–365 days or custom).</li>
          <li>Review result cards, charts, and scenario comparison.</li>
        </ol>
      </section>

      <section id="zi-model" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The zombie invasion mathematical model
        </h2>
        <p className="mt-3 text-muted-foreground">
          Compartments: <strong>S</strong> susceptible, <strong>E</strong>{' '}
          exposed/incubating, <strong>I</strong> infectious humans,{' '}
          <strong>Z</strong> zombies, <strong>R</strong> resistant/removed.
          Closed population: S+E+I+Z+R is conserved (zombie removals and
          recoveries move into R).
        </p>
        <div className={formulaBox}>
          <p className="font-medium">Daily transfers (conceptual)</p>
          <p className="font-mono text-xs">
            NewInfections = min(S, Z·c·β·S/(S+E+I)·(1−δ))
          </p>
          <p className="font-mono text-xs">E→I ≈ E / incubationDays</p>
          <p className="font-mono text-xs">I→Z = I · conversionRate</p>
          <p className="font-mono text-xs">Z→R = Z · removalRate</p>
          <p className="mt-2">
            Worked day-0 infection for the guide demo (10k humans, 10 zombies):{' '}
            ≈ {formatPopulation(demoInfect)} new exposures.
          </p>
          <p>
            After 30 days under those assumptions: humans ≈{' '}
            {formatPopulation(demoLast.humans)}, zombies ≈{' '}
            {formatPopulation(demoLast.zombies)} (conservation drift{' '}
            {demo.maxConservationDrift.toExponential(1)}).
          </p>
        </div>
      </section>

      <section id="zi-growth" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Zombie population growth
        </h2>
        <p className="mt-3 text-muted-foreground">
          Early growth can look roughly exponential while susceptibles are
          plentiful. Contacts, transmission, and conversion set the pace;
          removals and a shrinking S pool eventually slow growth. Finite
          population is a hard ceiling—the model never invents people.
        </p>
      </section>

      <section id="zi-survival" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Human survival and population decline
        </h2>
        <p className="mt-3 text-muted-foreground">
          Remaining humans are S+E+I. Immunity and recovery feed R; defense
          lowers new infections. The “% remaining” card is a population
          fraction under the fiction—not a scientifically established personal
          survival probability.
        </p>
      </section>

      <section id="zi-guide" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The zombie survival guide
        </h2>
        <p className="mt-3 text-muted-foreground">
          In real emergencies (storms, outages, epidemics of actual diseases),
          general preparedness helps: know local alerts, keep basic first-aid
          and water/food kits, maintain communication plans, and support
          community resilience. This section is generic readiness education—
          not combat or weapons instruction, and not advice for fighting
          fictional monsters.
        </p>
      </section>

      <section id="zi-real" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Zombies in the real world
        </h2>
        <p className="mt-3 text-muted-foreground">
          Folklore and horror media are cultural stories. Real pathogens have
          specific biology, incubation, and intervention evidence. A SEIZR
          zombie toy does not map to a named real disease and must not be
          mistaken for official risk communication.
        </p>
      </section>

      <section id="zi-facts" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Interesting zombie apocalypse facts
        </h2>
        <div className={tableWrap}>
          <table className="w-full min-w-[28rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Idea</th>
                <th className={th}>Note</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Compartment models</td>
                <td className={td}>
                  SIR/SEIR-style models are standard teaching tools for
                  epidemic dynamics (with real parameters and validation).
                </td>
              </tr>
              <tr>
                <td className={td}>Exponential growth</td>
                <td className={td}>
                  Early unchecked growth can look exponential until susceptibles
                  run out or interventions apply.
                </td>
              </tr>
              <tr>
                <td className={td}>Determinism</td>
                <td className={td}>
                  This calculator uses no RNG—same inputs, same curves—so you
                  can compare scenarios fairly.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="zi-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...ZOMBIE_FAQS]} />
        </div>
      </section>
    </article>
  );
}
