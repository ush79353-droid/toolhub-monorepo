export function ThreadPitchGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">Thread pitch</h2>
      <p>
        Pitch is the crest-to-crest distance along a fastener. This tool also
        solves threads per inch (TPI) and thread count from length.
      </p>
      <h2 id="formula">Formulas</h2>
      <p>
        P = L / n, TPI = n / L (with L in inches), and P = 1 / TPI. Length and
        pitch unit selectors convert into inches before solving.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>
        Source:{' '}
        <a
          href="https://www.omnicalculator.com/construction/thread-pitch"
          target="_blank"
          rel="noreferrer"
        >
          Omni Thread Pitch Calculator
        </a>
        .
      </p>
    </article>
  );
}
