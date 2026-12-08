import Link from 'next/link';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

const related = [
  {
    slug: 'social-distancing-calculator-coronavirus',
    label: 'Social Distancing Calculator – Coronavirus',
  },
  {
    slug: 'hand-sanitizer-calculator-coronavirus',
    label: 'Hand Sanitizer Calculator – Coronavirus',
  },
  {
    slug: 'event-risk-calculator-coronavirus',
    label: 'Event Risk Calculator – Coronavirus',
  },
  {
    slug: 'coronavirus-protection-swiss-cheese-model',
    label: 'Coronavirus Protection (Swiss Cheese Model)',
  },
] as const;

export function ClassroomSpacingGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section className="scroll-mt-28">
        <p>
          Classroom capacity depends on usable floor area, desk size, seating
          layout, and the clearances you require between desks. This calculator
          estimates how many desks can fit fully inside a seatable area under
          those assumptions.
        </p>
        <div className={calloutClass}>
          Public-health recommendations vary by location and time. Historical
          coronavirus distancing guidance is not a current universal
          requirement. Treat results as a planning aid, not a health or safety
          certification.
        </div>
      </section>

      <section id="cls-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use the classroom spacing calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Choose rectangular (aligned) or triangular (staggered) seating.</li>
          <li>Enter the required social distancing distance (center-to-center).</li>
          <li>Enter usable classroom length and width (teacher space excluded).</li>
          <li>Enter desk length and width.</li>
          <li>Enter minimum side-to-side and front-to-back edge clearances.</li>
          <li>Review the estimated student capacity and seating diagram.</li>
        </ol>
        <p className="mt-3">
          Larger desks or larger clearances reduce capacity. The engine uses the
          stricter of your edge clearances and the clearance implied by social
          distancing, and only counts desks that fit entirely inside the room.
        </p>
        <div className={calloutClass}>
          Measure the seatable area carefully. Do not subtract teacher space
          twice if it is already excluded from the dimensions you enter.
        </div>
      </section>

      <section id="cls-safety" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Safety and organizational concerns
        </h2>
        <p className="mt-3">
          Increasing desk spacing reduces how many students fit in a room and
          can affect circulation, teacher access, and scheduling. Capacity is
          only one part of a broader school plan that may also consider
          ventilation, cleaning, and local policy.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Classroom capacity and class sizes</li>
          <li>Desk placement and walkways</li>
          <li>Teacher accessibility</li>
          <li>Ventilation and hygiene routines</li>
          <li>In-person vs hybrid scheduling</li>
        </ul>
        <p className="mt-3">
          Desk spacing alone does not prevent coronavirus transmission.
        </p>
      </section>

      <section id="cls-precautions" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What precautions can schools take?
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Hygiene</strong> — handwashing access, hygiene education,
            and cleaning supplies where appropriate.
          </li>
          <li>
            <strong>Face coverings</strong> — follow current local public-health
            guidance rather than outdated mandates.
          </li>
          <li>
            <strong>Disinfection</strong> — clean commonly touched surfaces and
            shared equipment as local policy requires.
          </li>
          <li>
            <strong>Health checks</strong> — follow current attendance and
            illness guidance.
          </li>
          <li>
            <strong>Clear information</strong> — communicate layouts and
            expectations to families and staff.
          </li>
          <li>
            <strong>Outdoor activities</strong> — use outdoor space when
            weather, facilities, and school rules allow.
          </li>
        </ul>
      </section>

      <section id="cls-cando" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What can I do?
        </h2>
        <p className="mt-3 font-medium">For parents</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Ask how classrooms are organized.</li>
          <li>Review the school’s current policies.</li>
          <li>Discuss concerns with administrators.</li>
          <li>Follow applicable public-health guidance.</li>
        </ul>
        <p className="mt-4 font-medium">For teachers</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Arrange desks for access and clear walkways.</li>
          <li>Avoid unnecessary congestion at doors and supplies.</li>
          <li>Communicate seating expectations.</li>
          <li>Follow current school policies.</li>
        </ul>
        <p className="mt-4 font-medium">For school administrators</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Review classroom layouts and class sizes.</li>
          <li>Evaluate circulation and ventilation.</li>
          <li>Provide clear guidance to staff and families.</li>
          <li>Adapt arrangements to local requirements.</li>
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          This calculator is an educational planning aid, not a health or safety
          certification tool.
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
