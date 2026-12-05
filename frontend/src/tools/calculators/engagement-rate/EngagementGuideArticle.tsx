import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ER_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function EngagementGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="what-is-er" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is Engagement Rate?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Engagement rate measures how people interact with content—likes,
          comments, shares, saves, and other platform actions—relative to a
          chosen audience metric. Reach, impressions, followers, and views each
          produce different rates because the denominator changes. Marketers use
          ER to compare content performance, not as a universal quality score.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the Engagement Rate Calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>ER by reach</strong> — engagements and unique reach.
          </li>
          <li>
            <strong>ER by impressions</strong> — engagements and impressions.
          </li>
          <li>
            <strong>ER by followers</strong> — engagements and follower count.
          </li>
          <li>
            <strong>ER by views</strong> — engagements and video/page views.
          </li>
          <li>
            <strong>Average ER</strong> — multiple posts: arithmetic average of
            per-post rates plus weighted aggregate ER.
          </li>
        </ol>
        <div className={calloutClass}>
          Always match the denominator to the question you are asking. Do not
          compare a follower-based rate to a reach-based rate as if they were
          the same metric.
        </div>
      </section>

      <section id="how-to-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Calculate Engagement Rate?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Pick the audience metric, divide total engagements by that metric, and
          multiply by 100. Example: 250 engagements ÷ 5,000 reach × 100 = 5%.
        </p>
      </section>

      <section id="formulas" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Engagement Rate Formulas
        </h2>
        <div className={formulaBox}>
          <p>ER by Reach = (Engagements ÷ Reach) × 100</p>
          <p>ER by Impressions = (Engagements ÷ Impressions) × 100</p>
          <p>ER by Followers = (Engagements ÷ Followers) × 100</p>
          <p>ER by Views = (Engagements ÷ Views) × 100</p>
          <p>Average ER = Σ(post ER) ÷ number of posts</p>
          <p>Weighted ER = (Σ Engagements ÷ Σ Reach) × 100</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Arithmetic average and weighted ER differ when posts have unequal
          reach. Example: 5% and 3% average to 4%, but 250+300 engagements over
          5,000+10,000 reach weights to ≈3.67%.
        </p>
      </section>

      <section id="good-er" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What&apos;s a Good Engagement Rate? A Word on the Results
        </h2>
        <p className="mt-3 text-muted-foreground">
          “Good” depends on platform, industry, audience size, content format,
          organic vs paid distribution, and which denominator you used. There is
          no single universal benchmark. Treat results as relative signals
          within a consistent measurement method.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related Calculators</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <Link
              href="/tools/bounce-rate-calculator"
              className="text-primary hover:underline"
            >
              Bounce Rate Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/tools/conversion-rate-calculator"
              className="text-primary hover:underline"
            >
              Conversion Rate Calculator
            </Link>
          </li>
        </ul>
      </section>

      <section id="er-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...ER_FAQS]} />
        </div>
      </section>
    </article>
  );
}
