export function SnowLoadGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Snow load</h2>
      <p>
        Estimate snow pressure and total roof weight from cover thickness and
        snow type, then compare with NBC 2020 Part 9 permissible roof load for
        selected Canadian locations.
      </p>
      <h2 id="formula">Formula</h2>
      <p>
        Snow load (kPa) = thickness(m)×density×g/1000. Roof area =
        L×W/cos(pitch). Part 9 max ≈ max(0.55×Ss×Cw×Cs×Is + Sr, 1 kPa).
      </p>
      <h2 id="faq">FAQ</h2>
      <p>
        Densities follow Omni; Ss/Sr follow NBC Table C-2 curated city values
        (including BCBC for 100 Mile House).
      </p>
    </article>
  );
}
