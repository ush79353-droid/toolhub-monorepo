import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { WITCHER_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function WitcherGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is The Witcher Calculator?
      </h2>
      <p className={p}>
        An unofficial Omega Calculators fan tool that estimates how long it may
        take to read selected Witcher books, builds a weekday-aware schedule, and
        projects a finish date from your speed and daily reading time.
      </p>
      <p className={p}>
        This is an unofficial fan-created reading planner and is not affiliated
        with or endorsed by the creators, publishers, or rights holders of The
        Witcher.
      </p>

      <h2 id="how-works" className={h2}>
        How The Witcher Reading Calculator Works
      </h2>
      <pre className={pre}>{`Minutes per book = pages × minutes per page
Remaining minutes = remaining pages × minutes per page
Reading days = ceil(remaining minutes / daily minutes)
Finish date = schedule reading days on selected weekdays from start`}</pre>

      <h2 id="overview" className={h2}>
        The Witcher Book Series Overview
      </h2>
      <p className={p}>
        Andrzej Sapkowski’s saga follows Geralt of Rivia through short stories and
        a multi-novel arc, later joined by standalone novels. Adaptations and
        games diverge; this planner covers the books only.
      </p>

      <h2 id="order" className={h2}>
        The Witcher Reading Order
      </h2>
      <p className={p}>
        A common English plan is The Last Wish → Sword of Destiny → the five saga
        novels → Season of Storms, with Crossroads of Ravens as an optional
        prequel.
      </p>

      <h2 id="pub-vs-chrono" className={h2}>
        Publication Order vs Chronological Order
      </h2>
      <p className={p}>
        Polish first-publication years and English release dates differ (for
        example, Sword of Destiny appeared in Polish before The Last Wish’s 1993
        collection form, while many English readers still start with The Last
        Wish). Chronological lists rearrange prequels and mid-timeline novels but
        cannot erase overlapping short-story timelines.
      </p>

      <h2 id="how-many" className={h2}>
        How Many Witcher Books Are There?
      </h2>
      <p className={p}>
        This tool tracks nine core titles. Additional related publications may
        exist depending on language and edition—always check your shelf.
      </p>

      <h2 id="shorts" className={h2}>
        The Witcher Short-Story Collections
      </h2>
      <ul className={ul}>
        <li>The Last Wish</li>
        <li>Sword of Destiny</li>
      </ul>

      <h2 id="saga" className={h2}>
        The Main Witcher Saga
      </h2>
      <ul className={ul}>
        <li>Blood of Elves</li>
        <li>Time of Contempt</li>
        <li>Baptism of Fire</li>
        <li>The Tower of the Swallow</li>
        <li>The Lady of the Lake</li>
      </ul>

      <h2 id="standalone" className={h2}>
        Standalone Witcher Novels
      </h2>
      <ul className={ul}>
        <li>Season of Storms (2013)</li>
        <li>Crossroads of Ravens (2024)</li>
      </ul>

      <h2 id="how-long" className={h2}>
        How Long Does It Take to Read The Witcher?
      </h2>
      <p className={p}>
        Totals scale with pages and pace. A short custom three-book example at 2
        min/page and 60 min/day needs about 33 reading days for 970 sample pages.
      </p>

      <h2 id="speed" className={h2}>
        Reading Speed and Book Length
      </h2>
      <p className={p}>
        Presets use minutes per page. Edition length varies—edit page counts
        rather than trusting any single printed total.
      </p>

      <h2 id="daily" className={h2}>
        How to Create a Daily Reading Plan
      </h2>
      <p className={p}>
        Set daily minutes or hours, choose which weekdays count, and review the
        per-book schedule the calculator generates.
      </p>

      <h2 id="finish" className={h2}>
        How to Estimate a Completion Date
      </h2>
      <p className={p}>
        The finish date is the calendar day of your last scheduled reading
        session (plus optional break days), using date-only arithmetic.
      </p>

      <h2 id="schedule" className={h2}>
        Reading Every Day vs Weekends Only
      </h2>
      <p className={p}>
        Toggle weekday checkboxes. Fewer reading days stretches the calendar even
        when total reading minutes stay the same.
      </p>

      <h2 id="progress" className={h2}>
        How to Track Reading Progress
      </h2>
      <p className={p}>
        Mark completed books and enter pages already read in the current title.
        Progress % = completed pages ÷ total selected pages.
      </p>

      <h2 id="adjust" className={h2}>
        How to Adjust a Reading Plan
      </h2>
      <p className={p}>
        Change speed, daily time, order, or selection anytime—results update
        immediately.
      </p>

      <h2 id="tv" className={h2}>
        Reading Before Watching the Television Adaptation
      </h2>
      <p className={p}>
        Optional. Screen adaptations reorder and invent material; reading first
        is preference, not a requirement.
      </p>

      <h2 id="games" className={h2}>
        Reading Before Playing the Video Games
      </h2>
      <p className={p}>
        Games continue beyond the saga with original plots. Book knowledge helps
        context but is not mandatory for play.
      </p>

      <h2 id="diffs" className={h2}>
        Differences Between Books, Games, and Adaptations
      </h2>
      <p className={p}>
        Tone, chronology, and character arcs diverge across media. Treat each as
        its own experience.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Page-Count Estimates
      </h2>
      <ul className={ul}>
        <li>Defaults are illustrative, not certified edition specs.</li>
        <li>Rereads, notes, and audiobook pacing are not modeled.</li>
        <li>Break days are added after the reading sessions, not as duplicate weekday skips.</li>
      </ul>

      <h2 id="witcher-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...WITCHER_FAQS]} />
      </div>
    </article>
  );
}
