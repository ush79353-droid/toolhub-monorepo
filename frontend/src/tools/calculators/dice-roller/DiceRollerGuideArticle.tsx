import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DICE_FAQS } from './content';
import { DiceShapeIcon } from './DiceVisual';

const related = [
  { slug: 'yes-or-no-generator', label: 'Yes or No Generator' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
] as const;

const shapes = [
  {
    kind: 'd4' as const,
    title: 'Tetrahedron',
    faces: '4 faces',
    blurb: 'Four-sided die used in many tabletop and RPG systems.',
  },
  {
    kind: 'd6' as const,
    title: 'Cube',
    faces: '6 faces',
    blurb: 'The everyday board-game die with pip or numbered faces.',
  },
  {
    kind: 'd8' as const,
    title: 'Octahedron',
    faces: '8 faces',
    blurb: 'Common damage or effect die in role-playing games.',
  },
  {
    kind: 'd10' as const,
    title: 'Pentagonal Trapezohedron',
    faces: '10 faces',
    blurb: 'Usually called a D10; often paired for percentile rolls.',
  },
  {
    kind: 'd12' as const,
    title: 'Dodecahedron',
    faces: '12 faces',
    blurb: 'Twelve-sided die used in several RPG weapon and ability tables.',
  },
  {
    kind: 'd20' as const,
    title: 'Icosahedron',
    faces: '20 faces',
    blurb: 'The classic D20 for checks and saving throws.',
  },
] as const;

export function DiceRollerGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="dice-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is a Die?
        </h2>
        <p className="mt-3">
          A die is a small marked object that lands on one face to produce a
          random outcome. One object is a die; two or more are dice. Faces may
          show pips, numerals, or symbols.
        </p>
      </section>

      <section id="dice-used" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Are Dice Used For?
        </h2>
        <p className="mt-3">
          Dice drive board games, tabletop RPGs, classroom probability demos,
          raffles, and any activity that needs a quick random choice among equal
          options.
        </p>
      </section>

      <section id="dice-random" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How Random Is a Die?
        </h2>
        <p className="mt-3">
          An ideal fair die with N faces gives each face probability 1/N. A fair
          D6 is 1/6 per face. Real plastic dice can be slightly biased by
          manufacturing, wear, or uneven edges. This virtual roller models fair
          faces with cryptographic integers when the browser supports them.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="dice-test" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Test How Random Your Dice Are
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Fill a container with water and dissolve salt until a die floats.</li>
          <li>Note which face tends to rise.</li>
          <li>Repeat many times and tally orientations.</li>
          <li>Look for a face that appears far more often than chance.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">
          This is an informal physical check, not a lab-grade fairness test.
        </p>
      </section>

      <section id="dice-vs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Physical Dice vs Virtual Dice
        </h2>
        <p className="mt-3">
          Physical dice depend on motion and geometry. Virtual dice sample a
          random number generator and map the result to a face instantly. Both
          are useful for games; neither replaces certified randomness for
          security or gambling regulation.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="dice-shapes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Dice Shapes
        </h2>
        <p className="mt-3">
          Different polyhedra provide different outcome counts. More faces mean
          finer probability steps on a fair die.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shapes.map((item) => (
            <article
              key={item.kind}
              className="flex gap-3 rounded-xl border border-border bg-muted/30 p-3"
            >
              <DiceShapeIcon kind={item.kind} />
              <div>
                <h3 className="font-semibold text-accent">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.faces}</p>
                <p className="mt-1 text-sm">{item.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="dice-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...DICE_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
