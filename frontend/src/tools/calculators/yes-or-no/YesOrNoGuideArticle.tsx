import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { QUESTION_IDEAS } from './types';
import { YESNO_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const pre =
  'mt-3 overflow-x-auto rounded-lg border border-border bg-muted/20 p-3 text-xs text-accent';

export function YesOrNoGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is a Yes or No Generator?
      </h2>
      <p className={p}>
        An Omega Calculators tool that returns a random YES or NO—optionally next
        to a question you type—for games, icebreakers, and tiny everyday
        choices.
      </p>
      <p className={p}>
        <strong>
          This generator is intended for entertainment and low-stakes choices. It
          should not replace informed judgment or professional advice for
          medical, financial, legal, safety, or other important decisions.
        </strong>
      </p>

      <h2 id="how-works" className={h2}>
        How Does a Yes or No Generator Work?
      </h2>
      <pre className={pre}>{`1. (Optional) type a yes/no question
2. Click Generate
3. Draw a fair random bit (crypto when available)
4. Map 0 → YES, 1 → NO
5. Reveal once, then record in session history`}</pre>

      <h2 id="how-use" className={h2}>
        How to Use the Yes or No Generator
      </h2>
      <p className={p}>
        Add a question if you like, press Generate answer, then Generate again as
        needed. Copy or share the current result. Clear history or reload to
        reset the session.
      </p>

      <h2 id="really-random" className={h2}>
        Is the Generator Really Random?
      </h2>
      <p className={p}>
        Each activation requests a new bit from the browser’s cryptographic RNG
        when present. That is suitable for casual unbiased picks—not for
        cryptographic protocols beyond this UI’s scope.
      </p>

      <h2 id="fifty-fifty" className={h2}>
        How 50/50 Probability Works
      </h2>
      <p className={p}>
        Intended probability means each draw is equally likely YES or NO. It does
        not mean every short session shows exactly half and half.
      </p>

      <h2 id="repeats" className={h2}>
        Can YES or NO Repeat Multiple Times?
      </h2>
      <p className={p}>
        Yes. Independent draws allow streaks. Forcing alternation would bias the
        tool.
      </p>

      <h2 id="independent" className={h2}>
        Understanding Independent Random Events
      </h2>
      <p className={p}>
        Past answers do not change the next odds. After five YESes, the next
        draw is still about 50/50.
      </p>

      <h2 id="vs-informed" className={h2}>
        Random Decisions vs. Informed Decisions
      </h2>
      <p className={p}>
        Randomness breaks ties when both options are fine. Informed decisions
        weigh evidence, values, and consequences.
      </p>

      <h2 id="when-useful" className={h2}>
        When a Random Yes or No Answer Is Useful
      </h2>
      <p className={p}>
        Choosing a movie genre, picking who goes first, or ending a low-stakes
        stalemate—situations where either option is acceptable.
      </p>

      <h2 id="games" className={h2}>
        Using a Yes or No Generator for Games
      </h2>
      <p className={p}>
        Use it as a digital coin flip for house rules, bonus rounds, or party
        prompts.
      </p>

      <h2 id="challenges" className={h2}>
        Using It for Friendly Challenges
      </h2>
      <p className={p}>
        Dare-style prompts among consenting friends—keep challenges safe and
        optional.
      </p>

      <h2 id="everyday" className={h2}>
        Using It for Everyday Choices
      </h2>
      <p className={p}>
        Walk or stretch? Tea or water? Random help is fine when preferences are
        weak.
      </p>

      <h2 id="group" className={h2}>
        Using It for Group Activities
      </h2>
      <p className={p}>
        Let the group agree that a fair flip settles the tie—then generate once
        and move on.
      </p>

      <h2 id="entertainment" className={h2}>
        Using It for Entertainment
      </h2>
      <p className={p}>
        Treat answers as playful. Laugh at streaks; do not treat them as signs.
      </p>

      <h2 id="write-q" className={h2}>
        How to Write a Yes or No Question
      </h2>
      <pre className={pre}>{`Prefer binary, low-stakes prompts:
“Should I take a 10-minute break?”
Avoid multi-part or high-stakes questions.`}</pre>

      <h2 id="vs-prediction" className={h2}>
        The Difference Between Randomness and Prediction
      </h2>
      <p className={p}>
        Random tools sample chance. Prediction claims knowledge about what will
        happen. This tool only does the first.
      </p>

      <h2 id="fatigue" className={h2}>
        How Random Decisions Can Reduce Minor Decision Fatigue
      </h2>
      <p className={p}>
        Outsourcing tiny choices can free attention for bigger ones—use sparingly
        so you do not avoid thinking when thinking matters.
      </p>

      <h2 id="important" className={h2}>
        Why Random Answers Should Not Decide Important Matters
      </h2>
      <p className={p}>
        Health, money, safety, legal issues, and relationships need deliberation
        and expertise—not a 50/50 bit.
      </p>

      <h2 id="vs-coin" className={h2}>
        Comparing a Yes or No Generator With a Coin Flip
      </h2>
      <p className={p}>
        Same idea: two outcomes, equal chance. The digital version is faster to
        repeat and easier to share.
      </p>

      <h2 id="vs-wheel" className={h2}>
        Comparing a Yes or No Generator With a Decision Wheel
      </h2>
      <p className={p}>
        A wheel can host many options. This generator is dedicated to binary YES
        / NO with a clear history of flips.
      </p>

      <h2 id="chance" className={h2}>
        Understanding Probability and Chance
      </h2>
      <p className={p}>
        Probability describes long-run frequency. Your next click is still
        uncertain even if the long-run share approaches 50%.
      </p>

      <h2 id="history" className={h2}>
        How Decision History Works
      </h2>
      <p className={p}>
        Newest first, capped at 50, memory-only. Statistics mirror that list—not
        lifetime totals across visits.
      </p>

      <h2 id="uneven" className={h2}>
        Why Results May Appear Uneven
      </h2>
      <p className={p}>
        Variance. Ten flips can easily land 7–3. That does not prove bias by
        itself.
      </p>

      <h2 id="tips" className={h2}>
        Tips for Better Decision-Making
      </h2>
      <p className={p}>
        Clarify goals, list constraints, gather facts, then decide—or flip only
        when remaining options are equally fine.
      </p>

      <h2 id="avoid" className={h2}>
        When to Avoid Random Decisions
      </h2>
      <p className={p}>
        Skip randomness when harm, irreversible cost, or ethical duty is on the
        line.
      </p>

      <h2 id="ideas" className={h2}>
        Yes or No Question Ideas
      </h2>
      {QUESTION_IDEAS.map((group) => (
        <div key={group.category} className="mt-4">
          <h3 className="text-base font-semibold text-accent">
            {group.category}
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {group.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2 id="yesno-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...YESNO_FAQS]} />
      </div>
    </article>
  );
}
