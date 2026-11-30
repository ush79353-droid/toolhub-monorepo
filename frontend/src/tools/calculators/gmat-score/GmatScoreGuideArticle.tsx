import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GMAT_SCORE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function GmatScoreGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a GMAT Score Calculator?
      </h2>
      <p className={p}>
        A planning tool that takes Quantitative Reasoning, Verbal Reasoning, and
        Data Insights scores on the current GMAT Exam scale and produces an
        explicitly unofficial total estimate, section analysis, optional
        percentiles from GMAC tables, and target-planning helpers.
      </p>

      <h2 id="current-exam" className={h2}>
        Understanding the Current GMAT Exam
      </h2>
      <p className={p}>
        The current GMAT Exam has three scored sections—Quant, Verbal, and Data
        Insights—and a total score from 205 to 805. Official details live on
        mba.com and GMAC school resources.
      </p>

      <h2 id="focus" className={h2}>
        What Is the GMAT Focus Edition?
      </h2>
      <p className={p}>
        “Focus Edition” was the launch branding for the shorter, three-section
        exam. The same structure is now commonly called the GMAT Exam. Do not
        mix Focus totals with the older 10th Edition 200–800 scale without a
        concordance table.
      </p>

      <h2 id="range" className={h2}>
        Current GMAT Score Range
      </h2>
      <p className={p}>
        Sections: 60–90 (integers). Total: 205–805 in steps of 10; every valid
        total ends in 5.
      </p>

      <h2 id="how-scores" className={h2}>
        How GMAT Scores Work
      </h2>
      <p className={p}>
        GMAC scores the adaptive exam with a proprietary model. All three
        sections contribute equally to the published total. Percentiles describe
        relative standing among recent test takers and are updated over time.
      </p>

      <h2 id="quant" className={h2}>
        Quantitative Reasoning Score Explained
      </h2>
      <p className={p}>
        Quant measures mathematical reasoning and problem-solving on a 60–90
        scale. Enter the score from your practice or official report.
      </p>

      <h2 id="verbal" className={h2}>
        Verbal Reasoning Score Explained
      </h2>
      <p className={p}>
        Verbal covers reading comprehension and critical reasoning, also 60–90.
      </p>

      <h2 id="di" className={h2}>
        Data Insights Score Explained
      </h2>
      <p className={p}>
        Data Insights evaluates multi-source data analysis and interpretation on
        60–90. It is distinct from the retired Integrated Reasoning section.
      </p>

      <h2 id="total-calc" className={h2}>
        How the GMAT Total Score Is Calculated
      </h2>
      <p className={p}>
        Officially: only GMAC knows the exact mapping. In this calculator, when
        estimating, we use an illustrative linear model:{' '}
        <code>S = 205 + (600/90)×(Q+V+DI−180)</code>, then round to the nearest
        valid total ending in 5 and clamp to 205–805. This is not GMAC scoring.
      </p>

      <h2 id="proprietary" className={h2}>
        Why the Official Scoring Algorithm Cannot Be Exactly Reproduced
      </h2>
      <p className={p}>
        Item selection, adaptive paths, and scaling are proprietary. Public
        tools can only approximate. Always treat unofficial estimates as
        planning aids.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the GMAT Score Calculator
      </h2>
      <p className={p}>
        Enter three section scores (60–90). Review the estimated total,
        strongest/weakest sections, and optional target, simulator, combination
        finder, attempt comparison, and study-time planner. Or switch to
        official mode to record a user-reported GMAC total without overwriting
        it.
      </p>

      <h2 id="interpret" className={h2}>
        How to Interpret Estimated Scores
      </h2>
      <p className={p}>
        An estimate of 625 means “about 625 under this linear model,” not “your
        official score is 625.” Day-of performance and GMAC scoring can differ.
      </p>

      <h2 id="good-score" className={h2}>
        What Is a Good GMAT Score?
      </h2>
      <p className={p}>
        A good score is one that supports your target programs when combined
        with GPA, experience, and essays. Use school class profiles, not a
        universal cutoff.
      </p>

      <h2 id="percentiles" className={h2}>
        Understanding GMAT Percentiles
      </h2>
      <p className={p}>
        This tool maps totals to percentiles from GMAC’s concordance table
        (Published Aug. 2026; data July 1, 2021–June 30, 2026) when the score
        appears in that table—no invented interpolation. Section percentiles are
        not shown unless a verified section table is available.
      </p>

      <h2 id="percentile-change" className={h2}>
        How GMAT Percentiles Change
      </h2>
      <p className={p}>
        GMAC typically refreshes percentile tables around the third quarter each
        year. The same total can shift a few points of percentile rank.
      </p>

      <h2 id="old-scale" className={h2}>
        GMAT 205–805 vs Previous 200–800 Scale
      </h2>
      <p className={p}>
        They are different score systems. A 700 on the old exam is not the same
        as 700 on the current exam. Use GMAC concordance for rough linking.
      </p>

      <h2 id="conversion" className={h2}>
        Why Direct Score Conversion Is Misleading
      </h2>
      <p className={p}>
        Simple arithmetic “add 5” or “subtract 45” shortcuts ignore how score
        distributions differ. Prefer official concordance tables.
      </p>

      <h2 id="target" className={h2}>
        How to Set a GMAT Target Score
      </h2>
      <p className={p}>
        Pick a valid current-scale total (205, 215, … 805) near or above your
        schools’ typical range, then use the gap and simulator to explore
        section scenarios—without treating them as guarantees.
      </p>

      <h2 id="improve-q" className={h2}>
        How to Improve Quantitative Reasoning
      </h2>
      <p className={p}>
        Rebuild fundamentals, drill timed sets, and review every miss for
        concept vs. timing errors.
      </p>

      <h2 id="improve-v" className={h2}>
        How to Improve Verbal Reasoning
      </h2>
      <p className={p}>
        Practice active reading, argument structure, and elimination under time
        pressure.
      </p>

      <h2 id="improve-di" className={h2}>
        How to Improve Data Insights
      </h2>
      <p className={p}>
        Train multi-source tables, charts, and two-part analysis; emphasize
        accurate extraction over speed early, then add timing.
      </p>

      <h2 id="prepare" className={h2}>
        How to Prepare for the GMAT
      </h2>
      <p className={p}>
        Combine official-style practice, error logs, and a weekly hour budget.
        The study planner estimates available hours only.
      </p>

      <h2 id="practice" className={h2}>
        How to Interpret Practice-Test Results
      </h2>
      <p className={p}>
        Compare attempts with the side-by-side tool. Look for consistent section
        gains, not single-test spikes.
      </p>

      <h2 id="official-vs" className={h2}>
        Official vs Unofficial GMAT Scores
      </h2>
      <p className={p}>
        Only GMAC-issued scores are official. Estimates and practice totals are
        planning tools. Official mode stores what you type without claiming
        verification.
      </p>

      <h2 id="mba" className={h2}>
        GMAT Scores for Business School Applications
      </h2>
      <p className={p}>
        Admissions review the whole file. A higher score helps but does not
        guarantee admission; a lower score does not automatically disqualify
        strong candidates.
      </p>

      <h2 id="validity" className={h2}>
        GMAT Score Validity
      </h2>
      <p className={p}>
        Scores are typically valid for five years from the test date. Confirm
        current GMAC policy when you apply.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of GMAT Score Estimators
      </h2>
      <p className={p}>
        Linear models ignore adaptive difficulty and proprietary scaling. They
        cannot certify scores or predict school outcomes.
      </p>

      <h2 id="myths" className={h2}>
        Common GMAT Scoring Misconceptions
      </h2>
      <p className={p}>
        Myths include “section scores add to the total,” “old 800 equals new
        805,” and “any online calculator is official.” None of those are true.
      </p>

      <h2 id="examples" className={h2}>
        Worked Estimation Examples
      </h2>
      <p className={p}>
        Equal 80/80/80 → unofficial estimate 605. Reference 82/81/80 → 625.
        Minimum 60/60/60 → 205. Maximum 90/90/90 → 805. Target gap from 625 to
        705 = 80 points under the displayed totals. These are mathematical
        demonstrations of the fallback formula, not confirmed official
        conversions.
      </p>

      <h2 id="gmat-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...GMAT_SCORE_FAQS]} />
      </div>
    </article>
  );
}
