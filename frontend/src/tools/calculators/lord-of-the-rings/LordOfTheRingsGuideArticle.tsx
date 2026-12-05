import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { LORD_OF_THE_RINGS_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function LordOfTheRingsGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is The Lord of the Rings Calculator?
      </h2>
      <p className={p}>
        An Omega Calculators planner that estimates how long it may take to read
        selected Middle-earth books, watch selected film adaptations, or do
        both—with completion dates based on your daily availability. It is an
        independent fan tool, not an official franchise product.
      </p>

      <h2 id="read-time" className={h2}>
        How Long Does It Take to Read The Lord of the Rings?
      </h2>
      <p className={p}>
        Total minutes ≈ total pages ÷ pages per minute. Calendar days ≈
        ceil(total minutes ÷ daily reading minutes), counting only the weekdays
        you enable. Because editions differ, edit every page count.
      </p>

      <h2 id="watch-time" className={h2}>
        How Long Does It Take to Watch The Lord of the Rings?
      </h2>
      <p className={p}>
        Sum selected runtimes, then add optional breaks after each film except
        the last. Spread the marathon across days using your daily watching
        availability.
      </p>

      <h2 id="reading-order" className={h2}>
        The Lord of the Rings Reading Order
      </h2>
      <p className={p}>
        Publication order and fictional chronology are not the same. This
        planner offers publication order, main-trilogy order, and a custom
        reorder—none is declared the only correct path.
      </p>

      <h2 id="marathon" className={h2}>
        The Lord of the Rings Movie Marathon
      </h2>
      <p className={p}>
        Choose theatrical or extended defaults, override minutes as needed, set
        breaks, and see total duration plus a multi-day schedule if you cannot
        watch everything in one sitting.
      </p>

      <h2 id="hobbit" className={h2}>
        The Hobbit and The Lord of the Rings
      </h2>
      <p className={p}>
        The Hobbit is a related earlier adventure in the same legendarium; the
        film trilogies are separate adaptations. Include either or both in your
        plan as you like.
      </p>

      <h2 id="editions" className={h2}>
        Theatrical vs. Extended Editions
      </h2>
      <p className={p}>
        Extended cuts add scenes and change total runtime. Defaults reflect
        commonly cited lengths; your disc, broadcast, or stream may differ—edit
        the fields.
      </p>

      <h2 id="planning" className={h2}>
        Planning Your Middle-earth Journey
      </h2>
      <ul className={ul}>
        <li>Books mode for reading-only timelines.</li>
        <li>Movies mode for marathon timing.</li>
        <li>
          Both mode with sequential, parallel, or custom weekday scheduling.
        </li>
      </ul>

      <h2 id="speed" className={h2}>
        Reading Speed and Completion Time
      </h2>
      <p className={p}>
        Example (illustrative): 1,200 pages at 0.5 pages/minute is 2,400
        minutes (40 hours). At 60 minutes/day that is 40 reading sessions. Your
        numbers will differ.
      </p>

      <h2 id="tips" className={h2}>
        Tips for Planning a Movie Marathon
      </h2>
      <ul className={ul}>
        <li>Schedule breaks, meals, and sleep—do not treat estimates as a dare.</li>
        <li>Confirm the exact cut you own before locking a same-day plan.</li>
        <li>Spread long marathons across evenings if needed.</li>
      </ul>

      <h2 id="lotr-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...LORD_OF_THE_RINGS_FAQS]} />
      </div>
    </article>
  );
}
