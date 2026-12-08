import Link from 'next/link';
import { MODEL_NOTE, PROFILE_THRESHOLDS, WEIGHTS } from './config';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

const related = [
  { slug: 'test-grade-calculator', label: 'Test Grade Calculator' },
  { slug: 'final-grade-calculator', label: 'Final Grade Calculator' },
  { slug: 'high-school-gpa-calculator', label: 'High School GPA Calculator' },
  { slug: 'semester-grade-calculator', label: 'Semester Grade Calculator' },
] as const;

export function VolunteerEngagementGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          Showing up, sharing posts, and attending events are all forms of
          participation — but they do not always reflect the same level of
          volunteer engagement. This calculator helps you explore how long you
          have been volunteering, how you usually participate, how much time
          you dedicate, how you stay connected, and which action areas interest
          you. Your answers produce an engagement profile for reflection.
        </p>
        <div className={calloutClass}>{MODEL_NOTE}</div>
      </section>

      <section id="ve-about" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          About this calculator
        </h2>
        <p className="mt-3">
          The profile combines five areas into a score from 0 to 100:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong className="font-semibold">Volunteering duration</strong>{' '}
            ({WEIGHTS.experience * 100}%): longer active experience contributes
            a higher category score.
          </li>
          <li>
            <strong className="font-semibold">Participation activities</strong>{' '}
            ({WEIGHTS.activities * 100}%): more selected activity types raise
            this category (normalized to 10 options).
          </li>
          <li>
            <strong className="font-semibold">Weekly hours</strong>{' '}
            ({WEIGHTS.weeklyHours * 100}%): average time commitment maps to a
            fixed category score.
          </li>
          <li>
            <strong className="font-semibold">Communication channels</strong>{' '}
            ({WEIGHTS.communication * 100}%): how you stay connected with the
            organization (normalized to 7 channels).
          </li>
          <li>
            <strong className="font-semibold">Action interests</strong>{' '}
            ({WEIGHTS.interests * 100}%): scored interests among 10 mapped
            areas; “Other” does not add points by itself.
          </li>
        </ul>
        <p className="mt-3">Four illustrative profiles:</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {PROFILE_THRESHOLDS.map((p) => (
            <li key={p.id}>
              <strong className="font-semibold">
                {p.title} ({p.min}–{p.max})
              </strong>
              : {p.description}
            </li>
          ))}
        </ul>
        <p className="mt-3">
          This is a general self-assessment for reflection — not an official
          volunteer ranking, certification, or employment evaluation.
        </p>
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
                className="text-primary underline-offset-2 hover:underline"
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
