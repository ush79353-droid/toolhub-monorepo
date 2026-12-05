import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { WGY_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function WhatGradeWasIInYearGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Use our What Grade Was I in Year Calculator to quickly find out what
          grade you were in during any school year. Whether you are checking
          elementary years, high school progression, or a specific calendar year,
          this tool estimates your grade from your starting grade and start year.
        </p>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this calculator — What grade was I in [year]?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your starting grade from the dropdown.</li>
          <li>Choose the school year when that grade began.</li>
          <li>Pick the year of interest—the year you want to look up.</li>
          <li>Read the calculated grade for that year.</li>
        </ol>
        <div className={calloutClass}>
          Example: Kindergarten in 2016 → in 2024 you were in 8th Grade (eight
          years later). Related:{' '}
          <Link
            href="/tools/graduation-calculator-by-birthday"
            className="text-primary hover:underline"
          >
            Graduation Calculator by Birthday
          </Link>
          .
        </div>
      </section>

      <section id="how-many-hs-grades" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many grades are in high school?
        </h2>
        <p className="mt-3 text-muted-foreground">
          The US high school system generally has four grades: 9th, 10th, 11th,
          and 12th. A common full path is Kindergarten, then 1st–5th (elementary,
          depending on the district), 6th–8th (middle school), and 9th–12th (high
          school). Structures vary by state and district.
        </p>
      </section>

      <section id="sophomore-and-hs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What grade is sophomore year and other high school grades?
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">
                  Classification
                </th>
                <th className="py-2 font-semibold text-accent">Grade</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="py-2 pr-3">Freshman</td>
                <td className="py-2">9th Grade</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">Sophomore</td>
                <td className="py-2">10th Grade</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">Junior</td>
                <td className="py-2">11th Grade</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Senior</td>
                <td className="py-2">12th Grade</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="how-to-figure" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I figure out what grade I was in?
        </h2>
        <div className={formulaBox}>
          <p>Years elapsed = Year of interest − School year beginning</p>
          <p>Grade index = Starting grade index + Years elapsed</p>
          <p>Kindergarten = 0 … 12th Grade = 12</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Example: started 3rd Grade in 2010, look up 2015 → 2015 − 2010 = 5 →
          index 3 + 5 = 8 → 8th Grade. The calculator automates this continuous
          annual progression estimate.
        </p>
      </section>

      <section id="what-grade-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...WGY_FAQS]} />
        </div>
      </section>
    </article>
  );
}
