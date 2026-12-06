export function TimeOfDeathGuideArticle() {
  return (
  <div className="prose prose-sm max-w-none text-accent">
      <h2 id="what-is">Algor mortis</h2>
      <p>
        After death, the body gradually cools toward ambient temperature — algor
        mortis. Forensic teachers sometimes use a linear Glaister-style equation
        with a normal core of about 98.6&nbsp;°F (37&nbsp;°C) and a cooling
        rate that depends on whether the environment is below freezing.
      </p>
      <h2 id="formula">Teaching formula</h2>
      <p>
        Hours since death ≈ (98.6&nbsp;°F − body&nbsp;°F) / f, where f =
        1.5&nbsp;°F/hr when ambient &lt; 32&nbsp;°F (0&nbsp;°C), else
        0.75&nbsp;°F/hr. Reverse mode estimates body temperature after a chosen
        elapsed interval.
      </p>
      <h2 id="limits">Limits & uncertainty</h2>
      <p>
        Rigor mortis tables, livor patterns, and scene evidence are not modeled
        here. Always disclose uncertainty and defer to qualified forensic and
        medical examiners.
      </p>
      <p>See the FAQ accordion for common questions.</p>
    </div>
  );
}