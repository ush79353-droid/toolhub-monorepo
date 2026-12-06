export function PokemonGoWeightLossGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="how">How It Works</h2>
      <p>
        Pokémon GO eggs hatch after 2, 5, or 10 km of walking with an incubator.
        This tool multiplies egg distance by egg count, divides by your walking
        speed for time, then estimates calories and a rough fat-loss figure.
      </p>
      <h2 id="calories">Calorie Model</h2>
      <p>
        Calories use ShapeSense&apos;s flat (0% grade) walking polynomial in
        km/h, body weight in kg, and time in hours. Weight lost applies 7,700
        kcal per kg — a rule of thumb, not a clinical prediction.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
