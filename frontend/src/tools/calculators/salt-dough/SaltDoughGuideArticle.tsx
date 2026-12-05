import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SD_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function SaltDoughGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Salt Dough Calculator scales flour, salt, and water for craft salt
          dough. Choose a recipe, enter an ingredient amount, and the other
          quantities update to keep the recipe’s proportions. Use it for
          ornaments, simple models, and other handmade projects—not as a food
          recipe planner.
        </p>
      </section>

      <section id="sd-recipe" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Salt dough recipe</h2>
        <p className="mt-3 text-muted-foreground">
          Salt dough is a modeling mixture of flour, salt, and water. Makers use
          it for decorative crafts, Christmas ornaments, handmade models, and
          simple creative projects. Different recipes change firmness and
          detail—pick the proportions that match your goal.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Classic recipe — weight-based
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>200 g flour</li>
          <li>200 g salt</li>
          <li>125 g water</li>
        </ul>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Volume-based alternative
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>2 cups flour</li>
          <li>1 cup salt</li>
          <li>¾ cup water</li>
        </ul>
        <div className={formulaBox}>
          <p>
            Classic ratio: flour : salt : water = <strong>200 : 200 : 125</strong>
          </p>
          <p>
            Volume ratio: flour : salt : water = <strong>2 : 1 : ¾</strong> cups
          </p>
          <p>Do not mix the two systems in one batch without converting carefully.</p>
        </div>
        <div className={calloutClass}>
          Choose classic weight measures when you have a kitchen scale; use the
          cup recipe when measuring by volume. Consistency still depends on flour
          type and humidity.
        </div>
      </section>

      <section id="sd-make" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to make the salt dough?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Mix the flour and salt in a bowl.</li>
          <li>Gradually add water to the dry mixture.</li>
          <li>
            If the dough feels too stiff, add a small splash of water; if sticky,
            add a little flour—avoid flooding the dough.
          </li>
          <li>Knead until smooth and pliable.</li>
          <li>Rest briefly if the dough needs to relax.</li>
          <li>Store unused dough in an airtight container.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Aim for a smooth, non-crumbly consistency. Extra water thins the dough;
          too little leaves it dry and cracked. Drying or baking depends on piece
          thickness and your method—there is no single universal time or
          temperature for every project.
        </p>
        <div className={calloutClass}>
          <strong>Salt dough relies on the right balance of dry ingredients and
          water.</strong>
        </div>
      </section>

      <section id="sd-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the salt dough calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose the recipe type from the recipe dropdown.</li>
          <li>Review the recipe-specific ingredient proportions.</li>
          <li>Enter the flour quantity (or salt/water to scale from that field).</li>
          <li>Select measurement units for each ingredient.</li>
          <li>Review the automatically calculated salt quantity.</li>
          <li>Review the calculated water quantity.</li>
          <li>Adjust any ingredient if you want a different batch size.</li>
          <li>Check the ingredient summary.</li>
          <li>Use Share Result to share the scaled recipe.</li>
          <li>Use Clear All Changes to restore the classic default.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          For general cup and spoon conversions, see related measurement tools on
          Omega Calculators such as{' '}
          <Link
            href="/tools/cups-to-oz"
            className="text-primary hover:underline"
          >
            Cups to Oz
          </Link>
          .
        </p>
      </section>

      <section id="sd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...SD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
