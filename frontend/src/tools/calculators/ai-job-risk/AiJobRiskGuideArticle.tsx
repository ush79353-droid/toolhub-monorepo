import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { AJR_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function AiJobRiskGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The AI Job Risk Calculator estimates how artificial intelligence could
          affect the responsibilities you actually perform—not just your job
          title. Use it to spot automatable workflows, skills that stay human,
          and practical ways to work alongside AI. Related:{' '}
          <Link
            href="/tools/salary-calculator"
            className="text-primary hover:underline"
          >
            Salary Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/productivity-calculator"
            className="text-primary hover:underline"
          >
            Productivity Calculator
          </Link>
          .
        </p>
      </section>

      <section id="what-is-ai-job-risk" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Is AI Job Risk?
        </h2>
        <p className="mt-3 text-muted-foreground">
          “AI job risk” here means estimated exposure of your selected tasks to
          AI assistance or automation. Automating a task is not the same as
          replacing a person. AI may assist a worker, change how a job is done,
          or—in narrower cases—reduce demand for a specific activity. Most
          occupations mix highly automatable and hard-to-automate
          responsibilities.
        </p>
      </section>

      <section id="how-ai-affects-jobs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How Does AI Affect Different Jobs?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Exposure varies with the mix of repetitive administration, digital
          processing, analysis, creativity, human interaction, physical work,
          and complex decision-making. Adoption also depends on technology cost,
          regulation, organizational practice, and human oversight—not
          feasibility alone.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Use the AI Job Risk Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select or type your occupation.</li>
          <li>Choose your industry.</li>
          <li>Select your main responsibilities (multiple allowed).</li>
          <li>Describe the nature of your work.</li>
          <li>Indicate current AI usage.</li>
          <li>Review your estimated AI exposure score and band.</li>
          <li>Explore task-level results and recommendations.</li>
        </ol>
        <div className={formulaBox}>
          <p className="font-medium">Scoring (indicative Omega heuristic)</p>
          <p>
            Overall ≈ 65% average task exposure + 35% weighted dimension blend,
            then small work-style, industry, and AI-usage modifiers. Clamped
            0–100. Bands: Very Low 0–20 · Low 21–40 · Moderate 41–60 · High
            61–80 · Very High 81–100.
          </p>
        </div>
      </section>

      <section id="what-exposure-means" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What Does AI Exposure Mean?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A high exposure score means a larger portion of selected activities
          may be affected by AI technologies. It does not mean the occupation
          will disappear. A low score does not mean an occupation is fully
          protected from future change. Treat the result as a planning aid.
        </p>
        <div className={calloutClass}>
          This calculator does not use an external occupational dataset. Scores
          are transparent, deterministic heuristics based on your inputs.
        </div>
      </section>

      <section id="higher-exposure-tasks" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Jobs and Tasks With Higher AI Exposure
        </h2>
        <p className="mt-3 text-muted-foreground">
          Activities often more suitable for AI assistance or automation
          include routine data processing, basic administration, standardized
          documents, repetitive customer inquiries, routine content formatting,
          and structured information processing. Actual impact still depends on
          complexity and how tools are implemented.
        </p>
      </section>

      <section id="human-involvement" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Jobs and Tasks Requiring Human Involvement
        </h2>
        <p className="mt-3 text-muted-foreground">
          Complex interpersonal communication, empathy and care, physical work
          in unpredictable environments, professional accountability,
          negotiation, context-sensitive judgment, and leadership usually need
          substantial human involvement. That does not mean AI will never touch
          them—only that exposure patterns differ.
        </p>
      </section>

      <section id="prepare-for-ai" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to Prepare for AI in the Workplace
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Learn practical AI tools for your domain.</li>
          <li>Improve digital literacy and critical thinking.</li>
          <li>Strengthen communication and problem-solving.</li>
          <li>Deepen specialized knowledge.</li>
          <li>Practice AI verification and quality control.</li>
          <li>Adapt workflows as new tools appear.</li>
        </ul>
      </section>

      <section id="ai-as-tool" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          AI as a Tool Rather Than Just a Replacement
        </h2>
        <p className="mt-3 text-muted-foreground">
          Many workers already use AI for research assistance, documentation,
          data organization, communication support, brainstorming, and
          repetitive workflow automation. Human review remains essential for
          accuracy, ethics, and accountability.
        </p>
      </section>

      <section id="ai-job-risk-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...AJR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
