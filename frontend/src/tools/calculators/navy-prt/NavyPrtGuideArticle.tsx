export function NavyPrtGuideArticle() {
  return (
    <article className="prose-tool max-w-none text-sm text-muted-foreground">
      <h2 id="how-to-use" className="text-lg font-semibold text-accent">
        How to use this Navy PRT calculator
      </h2>
      <p>
        The Navy Physical Readiness Test (PRT) scores push-ups, a forearm plank,
        and a cardio modality. Each event is worth up to 100 points from official
        age and sex tables, for a 300-point maximum composite.
      </p>
      <p>
        Select sex, enter age in years, and pick whether the test was conducted
        below or at/above 5,000 ft elevation. Add push-up reps, plank time, and
        the timed result for your cardio event (1.5-mile run, 500-yard swim,
        450-meter swim, or 2-kilometer row).
      </p>
      <p>
        Performance categories follow Guide 5 (JUN 2021): Outstanding, Excellent,
        Good, Satisfactory, and Probationary tiers, with Failure when any event
        falls below the probationary minimum (45 points). Results are educational
        lookups — confirm current Guide-5A tables with your Command Fitness Leader.
      </p>
    </article>
  );
}