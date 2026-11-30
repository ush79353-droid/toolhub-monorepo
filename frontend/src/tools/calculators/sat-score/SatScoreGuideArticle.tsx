import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { SAT_SCORE_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function SatScoreGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <p className="text-xs text-muted-foreground">
        Educational overview only. Omega Calculators is not affiliated with or
        endorsed by College Board. SAT® is a registered trademark of College
        Board.
      </p>

      <h2
        id="what-is"
        className="mt-4 text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is the Digital SAT?
      </h2>
      <p className={p}>
        The Digital SAT is College Board’s computer-delivered SAT Suite exam. It
        uses shorter sections, built-in tools, and multistage adaptive modules
        instead of the older paper booklet format.
      </p>

      <h2 id="structure" className={h2}>
        How Is the Digital SAT Structured?
      </h2>
      <p className={p}>
        Each of Reading and Writing and Math has two modules. Standard scored
        question counts are 27+27 for Reading and Writing and 22+22 for Math (98
        total). See College Board’s structure guide for timing and breaks.
      </p>

      <h2 id="range" className={h2}>
        What Is the SAT Score Range?
      </h2>
      <p className={p}>
        Section scores run 200–800. The total is the sum of Reading and Writing
        plus Math (400–1600), typically reported in 10-point increments per
        section.
      </p>

      <h2 id="adaptive" className={h2}>
        How Does Digital SAT Adaptive Scoring Work?
      </h2>
      <p className={p}>
        Module 1 performance influences which Module 2 form you receive. Scoring
        accounts for item difficulty and response patterns, so percent correct
        alone is not the official score.
      </p>

      <h2 id="modules" className={h2}>
        What Is the Difference Between Module 1 and Module 2?
      </h2>
      <p className={p}>
        Module 1 is the first stage for everyone in that section. Module 2 is
        routed toward a higher- or lower-difficulty set based on Module 1
        results, within College Board’s adaptive design.
      </p>

      <h2 id="rw-score" className={h2}>
        What Is Reading and Writing Scoring?
      </h2>
      <p className={p}>
        Reading and Writing contributes one section score (200–800). Practice
        tools may show module correct counts (out of 54), which are raw—not
        scaled—measures.
      </p>

      <h2 id="math-score" className={h2}>
        How Is SAT Math Scored?
      </h2>
      <p className={p}>
        Math likewise yields a 200–800 section score. Raw practice counts use 44
        questions across two modules; official Math scores come only from College
        Board scoring.
      </p>

      <h2 id="total" className={h2}>
        How Is the Total SAT Score Calculated?
      </h2>
      <p className={p}>
        Total SAT Score = Reading and Writing + Math. Example: 650 + 700 = 1350.
        This calculator’s official mode performs that exact addition when you
        enter valid section scores.
      </p>

      <h2 id="from-correct" className={h2}>
        Can You Calculate an SAT Score from Correct Answers?
      </h2>
      <p className={p}>
        You can compute raw accuracy. You cannot recover College Board’s
        proprietary scaled score from correct counts without their scoring model
        or a verified practice-test conversion for that specific form.
      </p>

      <h2 id="raw-vs-scaled" className={h2}>
        Why Are Raw SAT Scores Different from Scaled Scores?
      </h2>
      <p className={p}>
        Raw counts tally correct items. Scaled scores place performance on a
        common 200–800 metric after adaptive routing and item calibration.
      </p>

      <h2 id="difficulty" className={h2}>
        How Does Question Difficulty Affect SAT Scoring?
      </h2>
      <p className={p}>
        Harder items generally carry different information for ability
        estimation than easier ones. That is why identical raw totals can map to
        different scaled results.
      </p>

      <h2 id="irt" className={h2}>
        What Is Item Response Theory?
      </h2>
      <p className={p}>
        IRT is a family of statistical models that relate response patterns to
        estimated ability, using item parameters (such as difficulty). College
        Board describes SAT scoring in terms of modern psychometric methods
        rather than a simple percent-correct table.
      </p>

      <h2 id="good-score" className={h2}>
        What Is a Good SAT Score?
      </h2>
      <p className={p}>
        “Good” is relative to your target colleges’ published middle ranges and
        your overall application. Avoid treating blog thresholds as official
        admissions rules.
      </p>

      <h2 id="perfect" className={h2}>
        What Is a Perfect SAT Score?
      </h2>
      <p className={p}>A perfect total is 1600 (800 + 800).</p>

      <h2 id="average" className={h2}>
        What Is the Average SAT Score?
      </h2>
      <p className={p}>
        College Board publishes annual SAT Suite reports with means and
        percentiles for defined cohorts. Check the latest report on
        satsuite.collegeboard.org rather than memorizing a single static
        average—this page does not invent a current national mean.
      </p>

      <h2 id="percentiles" className={h2}>
        How Do SAT Percentiles Work?
      </h2>
      <p className={p}>
        Percentiles compare your score with a defined group (for example, SAT
        users). Always note the population and report year. This calculator does
        not invent percentile tables.
      </p>

      <h2 id="s1200" className={h2}>
        What Does a 1200 SAT Score Mean?
      </h2>
      <p className={p}>
        A 1200 total is the sum of your two section scores. Its competitiveness
        depends on each college’s admitted-student ranges for that year.
      </p>

      <h2 id="s1300" className={h2}>
        What Does a 1300 SAT Score Mean?
      </h2>
      <p className={p}>
        1300 is a higher total that can open more selective options for some
        students, still subject to holistic review and school-specific data.
      </p>

      <h2 id="s1400" className={h2}>
        What Does a 1400 SAT Score Mean?
      </h2>
      <p className={p}>
        1400 typically signals strong section performance. Confirm fit against
        your shortlist’s Common Data Set or admissions statistics.
      </p>

      <h2 id="s1500" className={h2}>
        What Does a 1500 SAT Score Mean?
      </h2>
      <p className={p}>
        1500 is usually in a highly competitive band. Admissions still weigh
        rigor, essays, and context.
      </p>

      <h2 id="s1600" className={h2}>
        Is a 1600 SAT Score Possible?
      </h2>
      <p className={p}>
        Yes—perfect section scores of 800 and 800. It remains uncommon.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the SAT Score Calculator
      </h2>
      <p className={p}>
        Choose Practice to enter module correct counts and review raw
        accuracies, or Official to add College Board section scores into a total.
        Copy or share a labeled summary when ready.
      </p>

      <h2 id="improve-rw" className={h2}>
        How to Improve Reading and Writing Performance
      </h2>
      <p className={p}>
        Practice with official Digital SAT materials, review missed craft and
        evidence questions, and build steady reading stamina with timed modules.
      </p>

      <h2 id="improve-math" className={h2}>
        How to Improve SAT Math Performance
      </h2>
      <p className={p}>
        Drill algebra and problem-solving gaps, use the built-in Desmos-style
        tools purposefully, and rework errors by concept.
      </p>

      <h2 id="prepare" className={h2}>
        How to Prepare for the Digital SAT
      </h2>
      <p className={p}>
        Use Bluebook practice tests, learn the interface, and treat adaptive
        modules seriously—Module 1 accuracy influences Module 2 routing.
      </p>

      <h2 id="limits" className={h2}>
        SAT Score Estimation Limitations
      </h2>
      <p className={p}>
        Without a verified form-specific conversion table, this tool will not
        invent scaled section or total estimates from raw counts. That protects
        you from false precision.
      </p>

      <h2 id="reports" className={h2}>
        Official SAT Score Reports
      </h2>
      <p className={p}>
        Official scores, percentiles, and sending options live in your College
        Board account. Prefer those numbers for applications.
      </p>

      <h2 id="sat-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SAT_SCORE_FAQS]} />
      </div>
    </article>
  );
}
