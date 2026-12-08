import Link from 'next/link';
import { MODEL_NOTE } from './calculation';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'gpa-calculator', label: 'GPA Calculator' },
  {
    slug: 'high-school-gpa-calculator',
    label: 'High School GPA Calculator',
  },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
  { slug: 'grade-calculator', label: 'Grade Calculator' },
] as const;

const scaleRows = [
  ['A+', '97–100', '4.0', '4.3'],
  ['A', '93–96', '4.0', '4.0'],
  ['A-', '90–92', '3.7', '3.7'],
  ['B+', '87–89', '3.3', '3.3'],
  ['B', '83–86', '3.0', '3.0'],
  ['B-', '80–82', '2.7', '2.7'],
  ['C+', '77–79', '2.3', '2.3'],
  ['C', '73–76', '2.0', '2.0'],
  ['C-', '70–72', '1.7', '1.7'],
  ['D', '60–69', '1.0', '1.0'],
  ['F', 'Below 60', '0.0', '0.0'],
] as const;

export function CollegeGpaGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          College GPA summarizes academic performance across completed courses
          using letter (or percent) grades weighted by credit hours. Use this
          calculator for semester GPA, cumulative GPA, and “what-if” planning —
          always confirm your school’s official grade-point map.
        </p>
      </section>

      <section id="cgpa-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is GPA?
        </h2>
        <p className="mt-3">
          Grade Point Average converts letter grades to numeric grade points,
          multiplies by course credits (quality points), then divides by total
          credits. Higher-credit courses influence GPA more. Semester GPA covers
          one term; cumulative GPA folds in prior completed work.
        </p>
      </section>

      <section id="cgpa-scale" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          College GPA scale (4.0 GPA scale)
        </h2>
        <p className="mt-3">
          Illustrative conversion table — not a universal standard:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Letter</th>
                <th className="py-2 pr-2 font-semibold">% range</th>
                <th className="py-2 pr-2 font-semibold">4.0</th>
                <th className="py-2 font-semibold">4.3</th>
              </tr>
            </thead>
            <tbody>
              {scaleRows.map(([letter, pct, s4, s43]) => (
                <tr key={letter} className="border-b border-border/70">
                  <td className="py-1.5 pr-2">{letter}</td>
                  <td className="py-1.5 pr-2">{pct}</td>
                  <td className="py-1.5 pr-2 tabular-nums">{s4}</td>
                  <td className="py-1.5 tabular-nums">{s43}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="cgpa-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate college GPA? College GPA formula
        </h2>
        <div className={formulaClass}>GPA = Σ(Gᵢ × Cᵢ) / Σ Cᵢ</div>
        <p className="mt-3">Sample courses:</p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-2 font-semibold">Course</th>
                <th className="py-2 pr-2 font-semibold">Grade</th>
                <th className="py-2 pr-2 font-semibold">Credits</th>
                <th className="py-2 font-semibold">Points</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Mathematics', 'A', '3', '4.0'],
                ['Physics', 'B+', '4', '3.3'],
                ['Biology', 'A-', '3', '3.7'],
                ['Chemistry', 'B', '2', '3.0'],
              ].map(([c, g, cr, p]) => (
                <tr key={c} className="border-b border-border/70">
                  <td className="py-1.5 pr-2">{c}</td>
                  <td className="py-1.5 pr-2">{g}</td>
                  <td className="py-1.5 pr-2 tabular-nums">{cr}</td>
                  <td className="py-1.5 tabular-nums">{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3">
          Quality points: 12 + 13.2 + 11.1 + 6 = 42.3 over 12 credits → GPA =
          3.525 → <strong>3.53</strong>.
        </p>
        <ol className="mt-4 list-decimal space-y-1 pl-5">
          <li>List courses, grades, and credits.</li>
          <li>Convert grades to points.</li>
          <li>Multiply points × credits.</li>
          <li>Sum quality points and credits.</li>
          <li>Divide; format per your school’s policy.</li>
        </ol>
      </section>

      <section id="cgpa-cumulative" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Use our tool as a college cumulative GPA calculator
        </h2>
        <div className={formulaClass}>
          GPA_cum = (GPA_prev × C_prev + Q_sem) / (C_prev + C_sem)
        </div>
        <p className="mt-3">
          Example: previous 3.25 × 45 credits + semester 42.3 quality points over
          12 credits → 188.55 / 57 ≈ <strong>3.31</strong>. Averaging semester
          GPAs without credits is generally incorrect when credit totals differ.
        </p>
      </section>

      <section id="cgpa-average" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Average college GPA
        </h2>
        <p className="mt-3">
          “Average” GPA varies by institution, major, and degree level. Prefer
          dated school or departmental reports over a single national number.
        </p>
      </section>

      <section id="cgpa-good" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a good GPA in college?
        </h2>
        <p className="mt-3">
          It depends on program, scholarships, and graduate/career goals.
          Illustrative bands only:
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <tbody>
              {[
                ['3.7–4.0', 'Excellent'],
                ['3.3–3.69', 'Very good'],
                ['3.0–3.29', 'Good'],
                ['2.0–2.99', 'Satisfactory'],
                ['Below 2.0', 'May need improvement'],
              ].map(([range, label]) => (
                <tr key={range} className="border-b border-border/70">
                  <td className="py-1.5 pr-3 tabular-nums">{range}</td>
                  <td className="py-1.5">{label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Always check your college catalog, major requirements, and scholarship
          rules.
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
