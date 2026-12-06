export function OneRepMaxGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">What Is One-Rep Max?</h2>
      <p>
        One-rep max (1RM) is the heaviest load you can lift once with good form
        for a given exercise. Direct testing is demanding; submaximal sets are
        often converted with prediction formulas for programming.
      </p>
      <h2 id="epley">Epley Formula</h2>
      <p>
        When the lift is not specified, this calculator uses Epley: 1RM = w ×
        (1 + r / 30), where w is the load and r is repetitions completed. One
        repetition returns the entered load.
      </p>
      <h2 id="nsca">NSCA Coefficients</h2>
      <p>
        For squat, bench press, and deadlift, estimates multiply the completed
        load by NSCA exercise-specific coefficients for 1–10 reps. Fewer reps
        generally yield more reliable estimates.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
