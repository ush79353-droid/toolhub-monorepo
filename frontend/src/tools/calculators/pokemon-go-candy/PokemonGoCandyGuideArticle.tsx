import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculatePokemonCandyResults } from './calculation';
import { PGC_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const ex = calculatePokemonCandyResults(12, 120, false);
const exLucky = calculatePokemonCandyResults(12, 120, true);

export function PokemonGoCandyGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          In Pokémon GO, candy fuels evolutions. Different species need different
          amounts; your stock sets how many you can evolve in one sitting. Each
          evolution grants XP—doubled while a Lucky Egg is active—so planning a
          mass-evolution session saves time and maximizes experience.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/drop-chance-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Drop Chance Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/kd-calculator-killdeath-ratio"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            KD Calculator
          </Link>
          .
        </div>
      </section>

      <section id="pgc-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this Pokémon Go Candy Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter candies required to evolve your Pokémon.</li>
          <li>Enter total candy available for that species.</li>
          <li>Select whether you are using a Lucky Egg.</li>
          <li>Review how many Pokémon you can evolve.</li>
          <li>Check remaining candy and total XP.</li>
        </ol>
        <div className={formulaBox}>
          <p className="font-medium">
            Evolutions = ⌊available ÷ required⌋ · XP = evolutions × 500 (×1,000
            with Lucky Egg)
          </p>
          <p>
            Example: required {ex.candyRequired}, available {ex.candyAvailable},
            no Lucky Egg → {ex.evolutions} evolutions, {ex.candyConsumed} candy
            used, {ex.remainingCandy} left,{' '}
            {ex.totalXp.toLocaleString('en-US')} XP. With Lucky Egg:{' '}
            {exLucky.totalXp.toLocaleString('en-US')} XP.
          </p>
        </div>
      </section>

      <section id="pgc-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Other related calculators
        </h2>
        <p className="mt-3 text-muted-foreground">
          Pair this tool with other Omega utilities for gaming and everyday
          planning:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/length-converter"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Length Converter
            </Link>{' '}
            — distance and unit conversions for walks and egg distances.
          </li>
          <li>
            <Link
              href="/tools/drop-chance-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Drop Chance Calculator
            </Link>{' '}
            — cumulative odds for rare drops across many attempts.
          </li>
          <li>
            <Link
              href="/tools/minecraft-stack-calculator"
              className="font-medium text-primary underline-offset-2 hover:underline"
            >
              Minecraft Stack Calculator
            </Link>{' '}
            — inventory stack planning for another popular game.
          </li>
        </ul>
      </section>

      <section id="pgc-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PGC_FAQS]} />
        </div>
      </section>
    </article>
  );
}
