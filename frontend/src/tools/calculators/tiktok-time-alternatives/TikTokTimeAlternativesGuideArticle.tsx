import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { TIKTOK_FAQS } from './content';

export function TikTokTimeAlternativesGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          TikTok Time Alternatives Calculator
        </h2>
        <p className="mt-3 text-muted-foreground">
          Short-form feeds make it easy to lose track of minutes. This calculator
          estimates how TikTok sessions add up, then shows what that same time
          could look like as language study, physical activity, videos, podcasts,
          or reading—without shaming entertainment. Related:{' '}
          <Link
            href="/tools/social-media-time-alternatives-calculator"
            className="text-primary hover:underline"
          >
            Social Media Time Alternatives
          </Link>
          ,{' '}
          <Link
            href="/tools/tv-alternatives-calculator"
            className="text-primary hover:underline"
          >
            TV Alternatives Calculator
          </Link>
          .
        </p>
      </section>

      <section id="problem-tiktok" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The problem with TikTok (and social media in general)
        </h2>
        <p className="mt-3 text-muted-foreground">
          Infinite scroll and short clips can crowd out other activities simply
          because they are always available. The opportunity cost is the set of
          things you did not do with those minutes—not a moral judgment. Many
          people use social apps for connection, news, humor, and creativity;
          the issue is usually unintended duration, not the medium itself.
        </p>
      </section>

      <section id="mindless-scrolling" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Mindless scrolling and its pitfalls
        </h2>
        <p className="mt-3 text-muted-foreground">
          Habits form when cues (notifications, boredom, bedtime) trigger an
          automatic open. Sessions stretch without a planned stop. That can
          affect sleep schedules, deep work, or offline hobbies. Balanced digital
          habits mean noticing when use is intentional versus automatic—not
          quitting every app.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter how many TikTok sessions you typically have.</li>
          <li>Choose times per day, week, or month.</li>
          <li>Enter average duration per session (hours, minutes, or seconds).</li>
          <li>Review daily, weekly, monthly (average), and yearly totals.</li>
          <li>Pick a language and difficulty for an illustrative study-hour view.</li>
          <li>Choose an activity and enter body weight for MET calorie estimates.</li>
          <li>Set average video/podcast lengths and reading speed.</li>
          <li>Compare alternative videos, podcasts, and pages you could fit.</li>
        </ol>
      </section>

      <section id="learning-language" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Learning a language</h2>
        <p className="mt-3 text-muted-foreground">
          Consistency beats occasional marathons. Redirected TikTok minutes can
          become vocabulary, listening, speaking, reading, or writing practice.
          Difficulty tiers only change an illustrative hour benchmark; they do
          not guarantee proficiency. Background in related languages, immersion,
          and feedback quality matter more than the raw hour count.
        </p>
      </section>

      <section id="being-active" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Being active, touching grass
        </h2>
        <p className="mt-3 text-muted-foreground">
          Walking, running, cycling, swimming, dancing, hiking, jump rope,
          strength training, or yoga can use the same clock time estimated above.
          MET-based calories are planning figures. They do not imply that social
          media use is unhealthy—only that minutes are fungible.
        </p>
      </section>

      <section id="fun-not-productive" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Fun doesn&apos;t need to be productive
        </h2>
        <p className="mt-3 text-muted-foreground">
          Rest, hobbies, entertainment, creative play, reading for joy, and time
          with friends are valid uses of attention. This calculator shows options;
          it does not rank them. Replacing every scroll with “optimization” can
          be its own trap.
        </p>
      </section>

      <section id="life-balance" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          In the end, life is about balance
        </h2>
        <p className="mt-3 text-muted-foreground">
          Conscious time management means knowing what you get from each habit
          and adjusting when the mix no longer fits. Keep what serves you, trim
          what does not, and treat estimates as conversation starters—not scorecards.
        </p>
      </section>

      <section id="related-calculators" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/social-media-time-alternatives-calculator"
              className="text-primary hover:underline"
            >
              Social Media Time Alternatives Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/tv-alternatives-calculator"
              className="text-primary hover:underline"
            >
              TV Alternatives Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/every-second-calculator"
              className="text-primary hover:underline"
            >
              Every Second Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="faqs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...TIKTOK_FAQS]} />
        </div>
      </section>
    </article>
  );
}
