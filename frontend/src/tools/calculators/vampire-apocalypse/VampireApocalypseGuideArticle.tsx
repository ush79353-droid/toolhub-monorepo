import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { VAMPIRE_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const warnClass =
  'mt-4 rounded-xl border border-amber-300 bg-amber-50/80 px-4 py-3 text-sm text-amber-950';

export function VampireApocalypseGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Vampire Apocalypse Calculator is a playful population simulator.
          It estimates how a <em>hypothetical</em> vampire outbreak could change
          human and vampire numbers over time using a Lotka–Volterra–inspired
          predator–prey model. Pick a scenario, tweak rates, and watch curves
          for growth, decline, and optional crossover.
        </p>
        <p className="mt-3 text-muted-foreground">
          Outputs are for entertainment and learning about mathematical modeling—not
          scientific forecasts of real outbreaks.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/christmas-countdown-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Christmas Countdown Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/new-year-countdown-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            New Year Countdown Calculator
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

      <section id="vampire-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is vampirism?</h2>
        <p className="mt-3 text-muted-foreground">
          In folklore and fiction, vampires are undead or supernatural beings
          that feed on blood—stories ranging from Eastern European legends to
          modern novels and films. Interpretations differ: some vampires are
          cursed aristocrats, others viral “infected,” others romantic antiheroes.
        </p>
        <p className="mt-3 text-muted-foreground">
          Historically, fear of the restless dead, premature burial, and
          unexplained disease helped shape vampire beliefs. Modern media
          reinvented the myth many times. None of this describes a real human
          subspecies—vampires remain cultural figures, not biological organisms.
        </p>
        <div className={warnClass}>
          This calculator treats “vampires” as a fictional second population in a
          math model. It does not claim vampires exist.
        </div>
      </section>

      <section id="vampire-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the vampire apocalypse calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose a predefined scenario from the dropdown.</li>
          <li>Review initial human and vampire populations that load with it.</li>
          <li>Select Custom Scenario (or edit any field) to set your own story.</li>
          <li>Adjust human growth %, conversion %, interaction a, and mortality %.</li>
          <li>Optionally enable carrying capacity K for logistic human growth.</li>
          <li>Set simulation duration in years.</li>
          <li>Read the population-change summary and statistics.</li>
          <li>Study both charts (absolute populations and population share).</li>
          <li>Compare scenarios by switching presets—or Share / Reload / Clear.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Example: Vampire Outbreak starts with one vampire and high conversion.
          Over a few simulated years, humans may crash while vampires surge—then
          vampires can starve if hosts vanish. Your numbers will differ if you
          soften interaction a or raise mortality.
        </p>
      </section>

      <section id="vampire-lotka" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Predator-prey model: Lotka–Volterra equations
        </h2>
        <p className="mt-3 text-muted-foreground">
          The engine integrates a Lotka–Volterra–style system. With H humans and
          V vampires:
        </p>
        <div className={formulaBox}>
          <p>
            <strong>Humans (no carrying capacity):</strong> dH/dt = r<sub>H</sub>
            H − aHV
          </p>
          <p>
            <strong>Humans (with capacity K):</strong> dH/dt = r<sub>H</sub>H(1 −
            H/K) − aHV
          </p>
          <p>
            <strong>Vampires:</strong> dV/dt = bHV − dV
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
            <li>
              r<sub>H</sub> — human intrinsic growth rate (1/year)
            </li>
            <li>a — interaction / attack coefficient</li>
            <li>b — vampire recruitment (often a × conversion probability)</li>
            <li>d — vampire mortality rate</li>
            <li>K — optional human carrying capacity</li>
          </ul>
        </div>
        <p className="mt-3 text-muted-foreground">
          Growth, encounters, recruitment, and mortality can produce decline,
          boom–bust, or relative stability depending on parameters. Classical
          Lotka–Volterra systems can oscillate; this adapted model with clamping
          and large population scales behaves more like a storytelling epidemic
          toy than a precise ecological forecast.
        </p>
        <p className="mt-3 text-muted-foreground">
          Numerically we use fourth-order Runge–Kutta (RK4) with adaptive step
          size by duration, keep populations finite and non-negative, and never
          invent chart points—every curve comes from the integrator.
        </p>
      </section>

      <section id="vampire-bloodsuckers" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Bloodsuckers — are vampires among us?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Real animals that feed on blood (hematophagy) inspired parts of the
          myth—but they are not undead:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>Vampire bats</strong> — small mammals that lap blood from
            livestock; they do not turn humans into bats.
          </li>
          <li>
            <strong>Leeches</strong> — annelids used historically in medicine;
            blood meals fuel reproduction, not immortality.
          </li>
          <li>
            <strong>Mosquitoes</strong> — insects whose females need blood for
            eggs; major disease vectors, still ordinary insects.
          </li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Biology explains blood-feeding without supernatural conversion. The
          calculator’s “vampires” are a second ODE variable for fiction and math
          practice—not a claim that bloodsucking animals are vampires.
        </p>
      </section>

      <section id="vampire-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...VAMPIRE_FAQS]} />
        </div>
      </section>
    </article>
  );
}
