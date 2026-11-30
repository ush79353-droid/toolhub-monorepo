import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ENGLISH_LEARNING_TIME_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function EnglishLearningTimeGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is an English Learning Time Calculator?
      </h2>
      <p className={p}>
        It estimates study hours and calendar time to move between CEFR levels
        using your weekly lesson and self-study schedule. Results are planning
        aids—not certificates or guarantees of proficiency.
      </p>

      <h2 id="cefr" className={h2}>
        Understanding CEFR English Levels
      </h2>
      <p className={p}>
        The Common European Framework of Reference describes what learners can
        do at A1–C2. It does not mandate a fixed number of study hours.
      </p>

      <h2 id="a1" className={h2}>
        What Is A1 English?
      </h2>
      <p className={p}>
        Beginner: basic phrases, introductions, and simple communication.
      </p>

      <h2 id="a2" className={h2}>
        What Is A2 English?
      </h2>
      <p className={p}>
        Elementary: everyday communication in familiar situations.
      </p>

      <h2 id="b1" className={h2}>
        What Is B1 English?
      </h2>
      <p className={p}>
        Intermediate: independent communication in common situations.
      </p>

      <h2 id="b2" className={h2}>
        What Is B2 English?
      </h2>
      <p className={p}>
        Upper intermediate: more fluent interaction with complex topics.
      </p>

      <h2 id="c1" className={h2}>
        What Is C1 English?
      </h2>
      <p className={p}>
        Advanced use in academic, professional, and social contexts.
      </p>

      <h2 id="c2" className={h2}>
        What Is C2 English?
      </h2>
      <p className={p}>
        Highly proficient understanding and expression across complex contexts.
      </p>

      <h2 id="how-long" className={h2}>
        How Long Does It Take to Learn English?
      </h2>
      <p className={p}>
        Weeks ≈ remaining hours ÷ weekly hours. Example: 180 h ÷ 6 h/week = 30
        weeks. Fractional weeks round up only for “weeks needed to finish.”
      </p>

      <h2 id="weekly" className={h2}>
        How to Calculate Weekly Study Hours
      </h2>
      <p className={p}>
        Lesson hours = lessons × duration (convert minutes ÷ 60). Add optional
        self-study, conversation, and practice without double-counting.
      </p>

      <h2 id="lessons" className={h2}>
        How Many Lessons Should You Take Per Week?
      </h2>
      <p className={p}>
        Default example: 4 × 1.5 h = 6 lesson hours. Adjust for energy and
        budget; pair with self-study for balance.
      </p>

      <h2 id="to-a2" className={h2}>
        How Long Does It Take to Reach A2?
      </h2>
      <p className={p}>
        From A1 under typical hours: ≈95 hours of transition; at 6 h/week ≈ 16
        weeks (ceil).
      </p>

      <h2 id="to-b1" className={h2}>
        How Long Does It Take to Reach B1?
      </h2>
      <p className={p}>
        From A2 typical: ≈185 hours; at 6 h/week ≈ 31 weeks (ceil).
      </p>

      <h2 id="to-b2" className={h2}>
        How Long Does It Take to Reach B2?
      </h2>
      <p className={p}>
        From B1 typical: ≈175 hours; at 6 h/week ≈ 30 weeks.
      </p>

      <h2 id="to-c1" className={h2}>
        How Long Does It Take to Reach C1?
      </h2>
      <p className={p}>
        From B2 typical: ≈200 hours; at 6 h/week ≈ 34 weeks (ceil).
      </p>

      <h2 id="to-c2" className={h2}>
        How Long Does It Take to Reach C2?
      </h2>
      <p className={p}>
        From C1 typical: ≈350 hours; at 6 h/week ≈ 59 weeks (ceil).
      </p>

      <h2 id="beginner-pro" className={h2}>
        How to Estimate Study Hours From Beginner to Proficient
      </h2>
      <p className={p}>
        Use A1→C2 (or Pre-A1→C2) under one hour profile—never mix lower and
        upper bounds across levels.
      </p>

      <h2 id="schedule" className={h2}>
        How to Create an English Study Schedule
      </h2>
      <p className={p}>
        Set weekly hours, study days, start date, and optional breaks. Use
        intensity presets or reverse-plan from a deadline.
      </p>

      <h2 id="daily" className={h2}>
        How Many Hours Should You Study Daily?
      </h2>
      <p className={p}>
        Daily = weekly ÷ study days. Example: 10 h ÷ 5 days = 2 h/day.
      </p>

      <h2 id="intensity" className={h2}>
        Intensive vs Part-Time English Learning
      </h2>
      <p className={p}>
        Illustrative plans (3 / 6 / 12 / 20 h/week) change calendar length
        linearly in this model; real learning is not perfectly linear.
      </p>

      <h2 id="consistency" className={h2}>
        The Importance of Consistency
      </h2>
      <p className={p}>
        Steady weekly hours usually beat irregular cramming for retention—breaks
        stretch calendar time but keep active study hours the same.
      </p>

      <h2 id="listening" className={h2}>
        English Listening Practice
      </h2>
      <p className={p}>
        Count deliberate listening in practice hours; allocate weekly minutes in
        the study plan panel.
      </p>

      <h2 id="speaking" className={h2}>
        Speaking Practice
      </h2>
      <p className={p}>
        Conversation hours are separate from lesson time so you can track
        speaking without double-counting class talk.
      </p>

      <h2 id="grammar-vocab" className={h2}>
        Grammar and Vocabulary Learning
      </h2>
      <p className={p}>
        Suggested allocations reserve shares of the week for vocabulary and
        grammar—adjust to 100% total.
      </p>

      <h2 id="rw" className={h2}>
        Reading and Writing Practice
      </h2>
      <p className={p}>
        Reading/writing slots help balance input and output; exam emphasis
        increases structured skill time.
      </p>

      <h2 id="work" className={h2}>
        Learning English for Work
      </h2>
      <p className={p}>
        Business emphasis shifts hours toward speaking, vocabulary, and writing
        while keeping a review buffer.
      </p>

      <h2 id="exams" className={h2}>
        Preparing for English Proficiency Exams
      </h2>
      <p className={p}>
        Transition labels may show Cambridge-style abbreviations as hints.
        Exams are optional assessments—not required for every CEFR step.
      </p>

      <h2 id="ielts" className={h2}>
        Understanding CEFR vs IELTS
      </h2>
      <p className={p}>
        Different frameworks; approximate mappings exist officially. This tool
        plans CEFR hours, not IELTS band predictions.
      </p>

      <h2 id="cambridge" className={h2}>
        Understanding CEFR vs Cambridge English Qualifications
      </h2>
      <p className={p}>
        Cambridge exams align roughly to CEFR bands (e.g., B2 First). Use
        current official names alongside abbreviations where shown.
      </p>

      <h2 id="vary" className={h2}>
        Why Learning Timelines Vary
      </h2>
      <p className={p}>
        First language, prior languages, lesson quality, motivation, and
        immersion change outcomes even with identical hour totals.
      </p>

      <h2 id="limits" className={h2}>
        Limitations of Study-Hour Estimates
      </h2>
      <p className={p}>
        Linear hour models ignore diminishing returns and quality. Progress %
        is self-estimated. Never treat outputs as official CEFR requirements.
      </p>

      <h2 id="elt-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...ENGLISH_LEARNING_TIME_FAQS]} />
      </div>
    </article>
  );
}
