import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CLASSES } from './types';
import { HP5E_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function Hp5eGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          This HP calculator applies Dungeons &amp; Dragons 5th Edition character
          creation rules for maximum hit points. It combines class Hit Dice,
          character level, Constitution modifier, optional Hill Dwarf toughness,
          the Tough feat, and other permanent bonuses. Maximum HP is how much
          damage your character can generally absorb before dropping to 0
          current hit points—not temporary HP or current HP after a fight.
        </p>
      </section>

      <section id="hp5e-how-to" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the HP Calculator for 5e
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select whether the character is multiclassing.</li>
          <li>Choose the class (or distribute levels; first row = starting class).</li>
          <li>Set the character level (1–20).</li>
          <li>Enter the Constitution modifier.</li>
          <li>Toggle Hill Dwarf if Dwarven Toughness applies.</li>
          <li>Toggle Tough if the feat applies.</li>
          <li>Enter any additional permanent HP adjustment.</li>
          <li>Optionally switch to manual Hit Die rolls for levels after 1st.</li>
          <li>Read the maximum HP result and breakdown.</li>
          <li>Check the Hit Dice pool for short-rest recovery tracking.</li>
        </ol>
      </section>

      <section id="hp5e-what-are-hp" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Are Hit Points in DnD?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Hit points measure durability. Damage reduces current HP; healing
          restores it up to your maximum. Temporary hit points are a separate
          buffer and are not part of maximum HP. At 0 current HP a creature
          usually falls unconscious and may face death saving throws.
        </p>
      </section>

      <section id="hp5e-hit-die" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is a Hit Die in DnD 5e?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Each class has a Hit Die that sets 1st-level maximum HP and typical
          gains on later levels. You also spend Hit Dice on short rests to
          recover current HP.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40">
              <tr>
                <th className="px-3 py-2">Class</th>
                <th className="px-3 py-2">Hit Die</th>
              </tr>
            </thead>
            <tbody>
              {CLASSES.map((c) => (
                <tr key={c.id} className="border-t border-border">
                  <td className="px-3 py-2">{c.name}</td>
                  <td className="px-3 py-2">d{c.hitDie}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Fixed averages: d6→4, d8→5, d10→6, d12→7 (⌈HD/2⌉+1).
        </div>
      </section>

      <section id="hp5e-how-to-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate HP in 5e
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>1st level:</strong> Hit Die maximum + Constitution
            modifier.
          </li>
          <li>
            <strong>Later levels:</strong> average (or roll) + Constitution for
            each level after 1st.
          </li>
          <li>
            <strong>Hill Dwarf:</strong> +1 HP per character level.
          </li>
          <li>
            <strong>Tough:</strong> +2 HP per character level.
          </li>
          <li>
            <strong>Other permanent bonuses:</strong> add once to the total.
          </li>
        </ol>
        <div className={formulaBox}>
          <p>
            HP = HD<sub>max</sub> + CON + (L−1)(HD<sub>avg</sub> + CON) +
            L×(D+T) + B
          </p>
          <p>Example: Level 1 Barbarian, CON +2 → 12 + 2 = 14 HP.</p>
          <p>
            Example: Level 5 Wizard, CON +2 → 6 + 2 + 4×(4+2) = 32 HP.
          </p>
        </div>
      </section>

      <section id="related-tools" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/encounter-calculator-5e"
              className="text-primary hover:underline"
            >
              Encounter Calculator 5e
            </Link>
          </li>
          <li>
            <Link
              href="/tools/dnd-money-conversion"
              className="text-primary hover:underline"
            >
              DnD Money Conversion
            </Link>
          </li>
        </ul>
      </section>

      <section id="hp5e-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...HP5E_FAQS]} />
        </div>
      </section>
    </article>
  );
}
