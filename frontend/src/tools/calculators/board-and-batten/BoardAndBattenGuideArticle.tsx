export function BoardAndBattenGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <h2 id="what">What Is Board and Batten?</h2>
      <p>
        Board-and-batten siding places wide vertical boards on a wall and covers
        the seams with narrower battens. This worksheet estimates counts and
        linear material for boards, battens, furring rows, and trim.
      </p>
      <h2 id="formula">How Counts Are Estimated</h2>
      <p>
        Boards = ceil(wall width ÷ (board width + spacing)). Battens = boards −
        1. Board/batten material = count × wall height. Furring rows = floor(height
        ÷ on-center) + 1. Trim length = trim count × wall width. Omni example:
        3×5 m wall with 5 cm boards and 8 cm spacing → 24 boards / 23 battens.
      </p>
      <h2 id="faq">FAQ</h2>
      <p>See the FAQ accordion for common questions.</p>
    </article>
  );
}
